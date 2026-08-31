import { Box, Button, Checkbox, Divider, IconButton, Sheet, Table, Typography } from "@mui/joy";
import ProfileDropdown from "../Components/AvatarDropdown";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import KitchenIcon from "@mui/icons-material/Kitchen";
import StoreIcon from "@mui/icons-material/Store";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import api from "../API/api";
import { useEffect, useRef, useState } from "react";
import { type ShoppingList } from "../Components/InterfaceModels";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Shoppinglist(){

    // Create a ref for the element you want to turn into a PDF
    const shoppingListRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();
    // const currentWeekDate = '2026-08-24';
    const [items, setItems] = useState<ShoppingList[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    // ------- A helper function to get the week statr date
    const getWeekStartDate = (dateObj: Date) => {
        const start = new Date(dateObj);
        const dayofWeek = start.getDay();
        const diff = start.getDate() - dayofWeek + (dayofWeek === 0 ? -6 : 1);
        start.setDate(diff);
        return{
            currentWeekDate: start.toISOString().split("T")[0],
        }
    }
    const {currentWeekDate} = getWeekStartDate(new Date()); 

    // POST API TO FILL THE SHOPPING LIST TABLE WITH THE WEEKLY MEAL's INGREDIENT
    const GenerateList = async() => {
        setLoading(true)
        try{
            const response = await api.post(`/shoppinglist/${currentWeekDate}`)
            console.log(response.data.message)
        }
        catch(error){
            console.error(error)
        }
        finally{
            setLoading(false)
        }
    }
    // --------- Fetching the List of Shopping Items
    const FetchList = async() => {
        try{
            const response = await api.get(`/fetchlist/${currentWeekDate}`)
            console.log(response.data.message)
            const data = response.data
            setItems(data.items);
        } catch (error){
            console.error(error)
        }
    }
    // --------- Handle check toggle state of Items
    const handleToggleCheck = async(item_id: number) => {
        try{
            const response = await api.patch(`/shoppinglist/${item_id}`)
            const data = response.data
            setItems(prev => prev.map(item => item.id === item_id ? { ...item, is_purchased: data.is_purchased } : item));
            console.log(data.message)
        }
        catch (error){
            console.error(error)
        }
    }
    // -------- Handle=ing Deletion of Checked Items
    const handleDeleteChecked = async () => {
        try{
            const response = await api.delete(`/checkeditems/${currentWeekDate}`)
            const data = response.data
            setItems(prev => prev.filter(item => !item.is_purchased));
            console.log(data.message)
        } catch (error){
            console.error(error)
        }
    }

    useEffect(() => {
        FetchList();
    }, [])

    // ----------- HANDLING RECIPE DOWNLOADING
    const handleDownloadShoppingList = async () => {
        const element = shoppingListRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2, // High resolution for crisp text
                logging: false,
                windowWidth: 700,
                windowHeight: element.scrollHeight,
                ignoreElements: (el) => el.classList.contains('no-print'),
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfPageWidth = 210;
            const pdfPageHeight = 297;

            const margin = 10;
            const usableWidth = pdfPageWidth - (margin * 2);
            const imgWidth = usableWidth;
            const imgHeight = (canvas.height * usableWidth) / canvas.width;

            let heightLeft = imgHeight;
            let position = margin; // Start with top margin
            pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
            heightLeft -= (pdfPageHeight - (margin * 2));

            while (heightLeft > 0) {
                position = heightLeft - imgHeight + margin; // Shift position for next page
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
                heightLeft -= pdfPageHeight;
            }
            pdf.save('weekly-shopping-list.pdf');
            console.log("SHOPPING LIST PDF SAVED!");
            
        } catch (error) {
            console.error("Failed to generate shopping list PDF:", error);
        }
    };

    return(
        <Sheet>
            {/* -------- Nav Bar ----------- */}
            <Box sx={{
                display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, zIndex: 1000, bgcolor: '#faf6ee'
            }}>

                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',p: 0.5, 
                    // border: 'solid 1px red',
                }}>
                    <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize: 43, ml: 6, color: '#2e332a',}}>DishDiary</Typography>
                    <Box sx={{mr: 4}}>
                        <ProfileDropdown />
                    </Box>
                </Box>

                {/* Header 2.0 */}
                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',px: 2, py: 0.5, mb: 2,
                    // border: 'solid 1px green',
                }}>

                    {/* 2.0 LEFT */}
                    <Box sx={{
                        display: 'flex', flexDirection: 'row', gap: 2,
                    }}>
                        {/* ------ RECIPE BUTTON ------ */}
                        <Button size="sm" startDecorator={<MenuBookOutlinedIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#5b84a3', border: "solid 1.5px #5b84a3", borderRadius: 60, color: '#faf6ee',
                            '&:hover': {bgcolor: '#5b84a3e5', }
                        }}
                        onClick={()=> navigate('/Homepage')}> 
                        Recipes
                        </Button>
                        {/* ------ MEAL BUTTON ------ */}
                        <Button size="sm" startDecorator={<KitchenIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#5a9140', border: "solid 1.5px #5a9140", borderRadius: 60, color: '#faf6ee',
                            '&:hover': {bgcolor: '#5a9140e6', }
                        }}
                        onClick={()=> navigate('/Mealplanner')}> 
                        Meals
                        </Button>
                        {/* ------ SHOPPING BUTTON ------ */}
                        <Button size="sm" startDecorator={<StoreIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#3d6b2c', border: "solid 1.5px #5a9140", borderRadius: 60, color: '#faf6ee',
                            '&:hover': {bgcolor: '#3d6b2ce6', }
                        }}
                        onClick={()=> navigate('/Shoppinglist')}> 
                        Shopping List
                        </Button>
                        {/* ------ FAVORITE BUTTON ------ */}
                        <Button size="sm" startDecorator={<FavoriteBorderOutlinedIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#e2603a', border: "solid 1.5px #e2603a", borderRadius: 60, color: '#faf6ee',
                            '&:hover': {bgcolor: '#e2613ae4', }
                        }}
                        onClick={()=> navigate('/Favourites')}> 
                        Favourite
                        </Button>
                    </Box>
                </Box>
                <Divider sx={{height: 4,}} />
                
            </Box>

            {/* -------- Main Box ---------- */}
            <Box ref={shoppingListRef}>
                <Typography level="h3" textAlign={'center'} sx={{mt: 1}} >
                        Grocery Shopping List
                </Typography>
                <Typography level="body-sm" textAlign={'center'} sx={{ color: 'neutral.500', mt: 0.5 }}>
                    Generated automatically from your weekly meal plan
                </Typography>
                {/* ---- Buttons ----- */}
                <Box className='no-print'
                sx={{display: 'flex', flexDirection: 'row', mb: 2, px: 2, justifyContent: 'space-between'}}>
                    <Button
                        variant="solid" 
                        size="sm"
                        loading={loading} 
                        loadingPosition="start"
                        sx={{bgcolor: '#5a9140', borderRadius: 20,
                            '&:hover': {bgcolor: '#5a9140d9'},
                            // styles when loading
                            '&.MuiButton-loading': {
                                color: '#5a9140',
                            },
                        }}
                        startDecorator={<RefreshIcon sx={{fontSize: 18,}} />}
                        onClick={GenerateList} 
                    >
                        { loading ? "Refreshing.." : "Refresh List"}
                    </Button>
                    <Box>
                        {/* DELETE BUTTON */}
                        <Button 
                            sx={{bgcolor: '#e2603a', borderRadius: 20,
                                '&:hover': {bgcolor: '#e2613ae0'},
                                mr: 2,
                            }}
                            variant="solid" 
                            size="sm"
                            startDecorator={<DeleteIcon sx={{fontSize: 18,}} />}
                            onClick={handleDeleteChecked}
                        >
                            Delete Checked Items
                        </Button>
                        {/* DOWNLOAD BUTTON */}
                        <IconButton size="sm" className="no-print"
                        sx={{bgcolor: '#faf6ee', border: "none", borderRadius: 16, width: 32, height: 30, color: '#2e332a',
                            '&:hover': {bgcolor: 'rgba(46, 51, 42, 0.04)', },
                            '&:active': {bgcolor: 'rgba(46, 51, 42, 0.1)'}
                        }}
                        onClick={handleDownloadShoppingList}> 
                        <FileDownloadOutlinedIcon sx={{fontSize: 23, color: '#2e332a', }} />
                        </IconButton>
                    </Box>
                </Box>
                
                {/*-----  Shopping List Table ------*/}
                <Sheet
                variant="outlined" sx={{ borderRadius: 'sm', overflow: 'hidden' }}>
                    <Table sx={{
                        '& th': {
                            bgcolor: '#5a9140',
                            color: '#faf6ee'
                        },
                        '& tr': {
                            '&:hover': {
                                bgcolor: '#faf6ee',
                            }
                        }
                    }}>
                        <thead>
                            <tr style={{fontSize: 15, backgroundColor: '#f2a541', }}>
                                <th style={{ width: '100px', textAlign: 'center' }}>Status</th>
                                <th>Ingredient</th>
                                <th style={{ width: '200px', textAlign: 'center', paddingRight: '12px' }}>Quantity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 ? (
                                <tr>
                                    <td colSpan={3} style={{ textAlign: 'center', padding: '24px' }}>
                                        <Typography level="body-md" color="neutral">
                                            No shopping items found. Click "Refresh List" above!
                                        </Typography>
                                    </td>
                                </tr>
                            ) : (
                                items.map((item) => (
                                    <tr key={item.id}>
                                        <td style={{ textAlign: 'center' }}>
                                            <Checkbox 
                                                checked={item.is_purchased}
                                                onChange={() => handleToggleCheck(item.id)}
                                                color={item.is_purchased ? "success" : "neutral"}
                                            />
                                        </td>
                                        <td>
                                            <Typography 
                                                sx={{ 
                                                    textDecoration: item.is_purchased ? 'line-through' : 'none',
                                                    color: item.is_purchased ? 'text.tertiary' : 'text.primary',
                                                    textTransform: 'capitalize'
                                                }}
                                            >
                                                {item.ing_name}
                                            </Typography>
                                        </td>
                                        <td style={{textAlign: 'center'}}>
                                            <Typography 
                                                sx={{ 
                                                    textDecoration: item.is_purchased ? 'line-through' : 'none',
                                                    color: item.is_purchased ? 'text.tertiary' : 'text.primary'
                                                }}
                                            >
                                                {item.total_quantity} {item.unit}
                                            </Typography>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </Sheet>

            </Box>
        </Sheet>
    )
}
export default Shoppinglist