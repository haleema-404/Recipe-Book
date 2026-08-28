import { Box, Button, Divider, IconButton, Sheet, Typography } from "@mui/joy"
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import EditIcon from '@mui/icons-material/Edit';
import { useEffect, useRef, useState } from "react"
import api from "../API/api"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { type RecipeDetailsModel } from "../Components/InterfaceModels"

function RecipeDetails(){

    // Create a ref for the element you want to turn into a PDF
    const recipeRef = useRef<HTMLDivElement>(null);
    
    const navigate = useNavigate();
    const location = useLocation();
    const {id} = useParams();
    const[recipe, setRecipe] = useState<RecipeDetailsModel | null>(null);

    const fetchRecipeDetails = async () => {
        try{
            const response = await api.get(`/recipes/${id}`)
            console.log("RESPONSE: ", response)
            console.log("RECIPE DETAILS: ", response.data.recipe)
            // setRecipe(response.data.recipe)
            
            setRecipe({...response.data.recipe, 
                image: response.data.recipe.image_path,
            })

        } catch (error) {
            console.error(error)
        }
    }
    
    useEffect(() => {
        fetchRecipeDetails();
    }, [id])

    // Grab the 'from' path from state, or fallback to a default page if undefined
    const returnPath = (location.state as {from?: string })?.from || '/Homepage'
    const handleBack = () => {
        navigate(returnPath);
    }

    if (!recipe) {
        return <Typography sx={{ textAlign: 'center', m: 'auto' }}>Loading recipe...</Typography>;
    } 

    const BASE_URL = "http://127.0.0.1:8000";

    // ----------- HANDLING RECIPE DOWNLOADING
    const handleDownload = async () => {
        const element = recipeRef.current;
        if (!element) return;

        try {
            // 2. Convert the HTML element to a canvas image
            const canvas = await html2canvas(element, {
                scale: 2, // Increases quality/resolution of the PDF
                useCORS: true, // Handles images loaded from external URLs safely
                logging: false,
                windowWidth: element.scrollWidth, // Forc,es full width capture
                windowHeight: element.scrollHeight,
                ignoreElements: (element) => {
                    return element.classList.contains('no-print');
                }
            });

            const imgData = canvas.toDataURL('image/png');

            // 3. Initialize jsPDF (A4 size, portrait)
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfPageWidth = 210;
            const pdfPageHeight = 297;

            // Calculate image dimensions to fit PDF width while maintaining aspect ratio
            const imgWidth = pdfPageWidth;
            const imgHeight = (canvas.height * pdfPageWidth) / canvas.width;

            let heightLeft = imgHeight;
            let position = 0;

            // 4. Add the image to the PDF and trigger download
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pdfPageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight; // shift position for next page
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pdfPageHeight;
            }
            pdf.save(`${recipe.title}.pdf`); // You can dynamically name this using your recipe title!
            console.log("SAVED!")
            
        } catch (error) {
            console.error("Failed to generate PDF:", error);
        }
    };

    return(
        <Sheet ref={recipeRef} sx={{bgcolor: '#faf6ee', px: 3}}>
            {/* ----------  HEADER ----------- */}
            <Box sx={{position: 'sticky', top: 0, zIndex: 1000, bgcolor: '#faf6ee'}}>
                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',p: 0.5, 
                }}>
                    <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize: 43, ml: 6, color: '#2e332a',}}>DishDiary</Typography>
                </Box>

                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between', p: 0.5, gap: 1 }}>
                    {/* BACK BUTTON */}
                    <IconButton size="sm" className="no-print"
                    sx={{bgcolor: '#faf6ee', border: "solid 1.5px #2e332a", borderRadius: 16, width: 32, height: 30, color: '#2e332a',
                        '&:hover': {bgcolor: 'rgba(46, 51, 42, 0.04)', }
                    }}
                    onClick={handleBack}> 
                    <ArrowBackIosIcon sx={{fontSize: 12, color: '#2e332a', ml: 0.5}} />
                    </IconButton>

                    <Box sx={{
                    display: 'flex', flexDirection: 'row', p: 0.5, gap: 0.5 }}>
                        {/* EDIT BUTTON */}
                        <Button size="sm" startDecorator={<EditIcon sx={{fontSize: 14}} />}
                        className="no-print"
                        sx={{
                            bgcolor: '#f2a541', border: "solid 1.5px #f2a541", borderRadius: 60, color: '#faf6ee',
                            '&:hover': {bgcolor: '#f2a541e6',  }
                        }}
                        onClick={()=> navigate(`/recipe/${recipe.id}/edit`)}> 
                        Edit Recipe
                        </Button>
                        {/* DOWNLOAD BUTTON */}
                        <IconButton size="sm" className="no-print"
                        sx={{bgcolor: '#faf6ee', border: "none", borderRadius: 16, width: 32, height: 30, color: '#2e332a',
                            '&:hover': {bgcolor: 'rgba(46, 51, 42, 0.04)', },
                            '&:active': {bgcolor: 'rgba(46, 51, 42, 0.1)'}
                        }}
                        onClick={handleDownload}> 
                        <FileDownloadOutlinedIcon sx={{fontSize: 23, color: '#2e332a', }} />
                        </IconButton>
                    </Box>
                    
                </Box>
            </Box>
            <Box>
                <Typography 
                    level="h1" 
                    fontFamily="'Vollkorn SC', serif" 
                    sx={{ fontSize: { xs: 32, md: 43 }, mt: 6, textAlign: 'center', color: '#2e332a',
                    position: 'sticky', top: 105, zIndex: 1000, bgcolor: '#faf6ee'}}
                >
                    {recipe.title}
                </Typography>

                {/* Description */}
                <Typography level="body-lg" sx={{ mx: 'auto', my: 3, textAlign: 'center', maxWidth: '800px' }}>
                    {recipe.description}
                </Typography>

                {/* Dish Photo */}
                <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                    {!recipe.image ? (
                        <Typography level="body-md" sx={{fontStyle: 'italic', justifySelf: 'center', mt: 5,}}>Image has not been added for the dish yet!</Typography>
                    ):(
                        <img 
                        src={`${BASE_URL}${recipe.image}` } 
                        alt={recipe.title}
                        // crossOrigin="anonymous"
                        style={{ width: '100%', maxWidth: '750px', height: 'auto', borderRadius: '12px', objectFit: 'cover' }} 
                    />
                    )}
                </Box>

                {/* Recipe Metadata Bar */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center', 
                    my: 4, p: 2, backgroundColor: '#f9f9f6', borderRadius: '8px' 
                }}>
                    <Typography level="body-md"><strong>Category:</strong> {recipe.category}</Typography>
                    <Typography level="body-md"><strong>Cuisine:</strong> {recipe.cuisine}</Typography>
                    <Typography level="body-md"><strong>Prep-Time:</strong> {recipe.prep_time} minutes</Typography>
                    <Typography level="body-md"><strong>Cook-Time:</strong> {recipe.cook_time} minutes</Typography>
                    <Typography level="body-md"><strong>Servings:</strong> {recipe.servings} people</Typography>
                    <Typography level="body-md"><strong>Difficulty:</strong> {recipe.difficulty}</Typography>
                </Box>

                {/* Ingredients Section */}
                <Typography level="h3" sx={{ fontSize: 24, mt: 4, mb: 2, color: '#2e332a' }}>
                    Ingredients
                </Typography>
                <Box component="ul" sx={{ pl: 3, '& li': { mb: 1, fontSize: 18 } }}>
                    {/* Placeholder for dynamic mapping later: ingredients.map(...) */}
                    {recipe.ingredients?.map((item, index) => (
                        <li key={index}>
                            <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between', borderBottom: '1px solid #eee7d8',}}>
                                <Box>{item.name}</Box> <Box sx={{minWidth: 350, color: '#6b6f64'}}>{item.quantity} {item.unit} </Box>
                            </Box>
                            
                        </li>
                    ))}
                </Box>

                {/* Instructions Section */}
                <Typography level="h3" sx={{ fontSize: 24, mt: 4, mb: 2, color: '#2e332a' }}>
                    Instructions
                </Typography>
                <Box component="ol" sx={{ pl: 3, lineHeight: 1.8, '& li': { mb: 1.5, fontSize: 18 } }}>
                    {/* Placeholder for dynamic mapping later: instructions.map(...) */}
                    {recipe.instructions?.map((step, index) => (
                    <li key={index}>{step.description}</li>
                ))}
                </Box>
                {/* ----------- Tags --------- */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'left', 
                    my: 4, p: 2, backgroundColor: '#f9f9f6', borderRadius: '8px' 
                }}>
                    {recipe.tags?.map((tags, index) => (
                        <Typography key={index} level="body-md" sx={{color: '#173c0a', fontWeight: 'bold'}}> 
                            #{tags.name} 
                        </Typography>
                    ))}
                </Box>

                <Divider sx={{ my: 8 }} />
            </Box>
        </Sheet>
    )
}

export default RecipeDetails