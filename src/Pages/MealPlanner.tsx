import { Box, Button, Divider, FormControl, FormLabel, IconButton, Input, Modal, ModalClose, ModalDialog, Sheet, Typography } from "@mui/joy";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import KitchenIcon from "@mui/icons-material/Kitchen";
import StoreIcon from "@mui/icons-material/Store";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import DeleteIcon from "@mui/icons-material/Delete";
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import React from "react";
import api from "../API/api";
import { type MealPlanner } from "../Components/InterfaceModels";
import ProfileDropdown from "../Components/AvatarDropdown";

// ------- COLOR MAP ---------
const mealType = ["Breakfast", "Lunch", "Dinner"]
const mealColor: Record<string, {bg: string, border: string}>={
    Breakfast: {bg: '#5b84a3e0', border: '6px solid #5b84a3'},
    Lunch: {bg: '#f5a946', border: '6px solid #f2a541'},
    Dinner: {bg: '#467236', border: '6px solid #3d6b2c'}
}

function Mealplanner(){

    const navigate = useNavigate();
    // This attaches the 'from' location whenever clicking into a page
    // using this for naviagtingn to the recipe detail page, so when clicked 'backed' from there, it switches back to
    // meal page (or whatever page it was clicked from)
    const location = useLocation();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [meals, setMeals] = useState<MealPlanner[]>([])

    // Prev and Next Navigations
    const handlePreviousWeek = () => {
        const d = new Date(currentDate);
        d.setDate(d.getDate() - 7);
        setCurrentDate(d);
        
        const { weekStartDate } = getWeekStartDate(d);
        setCurrentWeekStart(weekStartDate);
    };
    // Handler for "Next Week" button
    const handleNextWeek = () => {
        const d = new Date(currentDate);
        d.setDate(d.getDate() + 7);
        setCurrentDate(d);

        const { weekStartDate } = getWeekStartDate(d);
        setCurrentWeekStart(weekStartDate);
    };

    //  ---------- Helper to get the 7 days of the current week based on currentDate
    const getWeekDays = (date: Date) => {
        const start = new Date(date);
        const dayofWeek = start.getDay();
        const diff = start.getDate() - dayofWeek + (dayofWeek === 0 ? -6 : 1); // Adjust for Monday start
        start.setDate(diff);

        return Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return d;
        });
    };
    // ----------- another helper function to get the week start date and the days
    const getWeekStartDate = (dateObj: Date) => {
        const start = new Date(dateObj);
        const dayofWeek = start.getDay();
        const diff = start.getDate() - dayofWeek + (dayofWeek === 0 ? -6 : 1);
        start.setDate(diff);
        // Remap dayOfWeek so Monday = 0, Tuesday = 1, ..., Sunday = 6
        const adjustedDayOfWeek = dayofWeek === 0 ? 6 : dayofWeek - 1;
        // extracting the month nmae = respective to the week atart date
        const monthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(start);
        return{
            weekStartDate: start.toISOString().split("T")[0],
            dayOfWeek: adjustedDayOfWeek,
            monthName: monthName
        }
    }
    
    const weekDays = getWeekDays(currentDate);
    const [activeCell, setActiveCell] = useState<{date: string, day: string, meal: string} | null>(null);
    const [dishName, setDishName] = useState("");
    // ---------- Add REcipe Modal Open and Close ---------
    const handleOpenRecipeCard = (date: string, day: string, meal: string) => {
        setActiveCell({date, day, meal});
        setDishName("");
    }
    const handleCloseRecipeCard = () => {
        setActiveCell(null);
    }
    // ---------- SUBMITTING THE RECIPE NAME ---------
    const handleDishSubmit =  async(event: any) => {
        event.preventDefault();

        if (!activeCell?.date)
            return;

        const selectedDate = new Date(activeCell.date)
        const {weekStartDate, dayOfWeek} = getWeekStartDate(selectedDate);
        const payload = {week_start_date: weekStartDate,
                        day_of_week: dayOfWeek,
                        recipe_name: dishName,
                        meal_slot: activeCell?.meal,
        }
        try{
            console.log(payload)
            const response = await api.post("/mealplan", payload)
            const data = response.data;
            console.log(data)
            handleCloseRecipeCard();
            displayWeeklyMeals();
        }
        catch(error: any){
            console.error(error)
            const errorMessage = error.response.data.detail;
            alert(errorMessage)
        }
    }

    // ---------- FETCHING THE MEALS to display, as per the week -------------
    const [currentWeekStart, setCurrentWeekStart] = useState<string>(() => {
        const {weekStartDate} = getWeekStartDate(new Date()); 
        return weekStartDate;
    })
    const {monthName} = getWeekStartDate(currentDate);
    const displayWeeklyMeals = async () => {
        console.log("inside Display")
        
        try{
            const response = await api.get("/mealplan", {
                params: {
                    week_start: currentWeekStart
                }
            });
            const data = response.data;
            console.log(data.recipe_details)
            setMeals(data.recipe_details);
        } catch (error) {
            console.log(error)
            setMeals([])
        }
    }
    //  -------------- PAGE RENDER OR REFRESH -----------------
    useEffect(() => {
        displayWeeklyMeals();
    }, [currentWeekStart])
// ------------- DELETING MEAL THROUGH ITS ID ------------------
    const deleteMeal = async (meal_id: number) => {
        try{
            const response = await api.delete(`/meals/${meal_id}`)
            console.log(response.data.message)
            alert(response.data.message)
            displayWeeklyMeals();
        } catch (error: any) {
            console.log(error);
            const errorMessage = error.response.data.detail;
            alert(errorMessage)
        }
    }

    return(
        <Sheet> 
            {/* -------- Nav Bar ----------- */}
            <Box sx={{
                display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, zIndex: 1000, bgcolor: '#faf6ee'
                // border: 'solid 1px black',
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

            {/* ----------- Main ----------- */}
            <Box sx={{py: 2}}>
                {/* Top Week-Navigation Bar */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, mx: 2, }}>
                    <IconButton
                        variant="outlined"
                        size="sm"
                        onClick={handlePreviousWeek}
                        sx={{borderRadius: '50%'}}
                    >
                        <ChevronLeftIcon />
                    </IconButton>
                    <Typography level="h2" fontSize={25}>{monthName}</Typography>
                    <IconButton
                        variant="outlined"
                        size="sm"
                        onClick={handleNextWeek}
                        sx={{borderRadius: '50%'}}
                    >
                        <ChevronRightIcon />
                    </IconButton>
                </Box>

                {/* Grid Matrix */}
                <Box
                    sx={{
                    display: 'grid',
                    gridTemplateColumns: `140px repeat(7, minmax(150px, 1fr))`,
                    gap: 0.5,
                    minWidth: 900,
                    mx: 2
                    }}
                >
                    {/* Top-Left Corner Cell */}
                    <Box sx={{ p: 2,  }}>
                        <Typography level="h4" fontSize='lg' textAlign={'center'}>Meal / Day</Typography>
                    </Box>

                    {/* Week - Day Headers */}
                    {weekDays.map((day, idx) => (
                    <Box key={idx} sx={{ px: 1.5, py: 1, textAlign: 'center', bgcolor: '#a9d18e', borderRadius: 'sm' }}>
                        <Typography level="title-md" sx={{color: '#2e332a'}}>
                            {day.toLocaleDateString('en-PK', { weekday: 'long' })}
                        </Typography>
                        <Typography level="body-sm" sx={{color: '#2e332a'}}>
                            {day.toLocaleDateString('en-PK', { month: 'numeric', day: 'numeric', year: 'numeric' })}
                        </Typography>
                    </Box>
                    ))}
                    {/* ------- Side Time Slots and the Cells Grids ----- */}
                    {mealType.map((meal) => {
                    const currentTheme = mealColor[meal];
                    return(
                    <React.Fragment key={meal}>
                        {/* Y-Axis Sidebar Label */}
                        <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            p: 2,
                            fontWeight: 'bold',
                            bgcolor: currentTheme.bg,
                            color: 'white',
                            borderRadius: 'sm',
                        }}
                        >
                        {meal}
                        </Box>

                        {/*  ------------ Date-Meal Cells ------------ */}
                        {weekDays.map((day, idx) =>{
                            const dateStr = day.toISOString().split('T')[0];
                            // Converting the date to the corresponding WeekDay Name 😊
                            // Format options for the weekday
                            const options: Intl.DateTimeFormatOptions = { weekday: 'long' }; 
                            const weekday: string = new Intl.DateTimeFormat('en-US', options).format(day);

                            // getting all the day numbers (0 to 6) and adjusting it to have Monday at 0 instead of Sunday at 0
                            const jsday = day.getDay();
                            const dayOfWeekIndex = jsday === 0 ? 6 : jsday - 1;
                            // Finding the days with the assigned meal so they can have the meal name and cook-time, whereas those cells
                            // which do not have any meals assinged to them yet remains empty/ as it is
                            const assingedMeals = meals.find(
                                (m) => m.day_of_week === dayOfWeekIndex && m.meal_slot === meal
                            );
                            // Return IF/ELSE statement to display the meal name or empty boxes
                            return (
                                <Box key={idx}>
                                    {assingedMeals ? (
                                        // if there is meal for the slot, display the name and cooktime and the delet button
                                        <Box 
                                        onClick={() => navigate(`/recipes/${assingedMeals.recipe_id}`, {
                                            state: { from: location.pathname}
                                        })}
                                        sx={{ display: 'flex', flexDirection: 'column', textAlign: 'center', justifyContent: 'space-between', 
                                            border: "1px solid grey", borderRadius: 10, minHeight: 118, cursor: 'pointer', borderLeft: currentTheme.border,
                                            '&:hover': {border: '1px solid grey', borderLeft: currentTheme.border, transform: 'scale(1.03)' } 
                                            }}>
                                            <Box sx={{mt: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5,}}>
                                                <Typography level="h4" sx={{fontSize: 16}}>{assingedMeals.recipeTitle}</Typography>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'neutral.500' }}>
                                                    <TimerOutlinedIcon sx={{ fontSize: '0.9rem' }} />
                                                    <Typography level="body-xs" sx={{ fontSize: '0.75rem', color: 'inherit' }}>
                                                        {assingedMeals.cook_time} mins
                                                    </Typography>
                                                </Box>                                            
                                            </Box>
                                            <Box sx={{textAlign: 'right' }}>
                                                <Button sx={{ bgcolor: 'transparent', color: 'red', 
                                                    '&:hover': {bgcolor: 'transparent', cursor: 'default'}
                                                }}
                                                onClick={(e) => { e.stopPropagation();
                                                    deleteMeal(assingedMeals.id)
                                                }}><DeleteIcon 
                                                sx={{ fontSize: 20, '&:hover': {textShadow: '2px 2px 5px #555555',} }}/></Button>
                                            </Box>
                                        </Box>
                                    ) : (
                                        // If the meal hasn't yet been assinged, show empty slot
                                        <Box 
                                        onClick={() => handleOpenRecipeCard(dateStr, weekday, meal)}
                                        sx={{border: "1px dashed grey", borderRadius: 10, minHeight: 118, 
                                            display: 'flex', flexDirection: 'column', cursor: 'pointer',
                                            '&:hover': {border: '1px dashed black'}
                                        }}>
                                            <Button 
                                            sx={{ justifyContent: 'flex-start', color: 'black', bgcolor: 'transparent', m: 'auto', borderRadius: 10,
                                                '&:hover': {bgcolor: 'transparent'}
                                            }}>
                                                +
                                            </Button>
                                        </Box>
                                    )}
                                    
                                </Box>
                            );
                        })}
                    </React.Fragment>
                    );
                    })}
                    {/*  ----------- Add Recipe name Modal -----------------*/}
                    <Modal open={Boolean(activeCell)} onClose={handleCloseRecipeCard}>
                        <ModalDialog layout="center" minWidth={350}>
                        <ModalClose variant="plain" sx={{ m: 1 }} />
                            <Typography level="h4" fontSize={18} sx={{
                                mt: 3,

                            }}>Add {activeCell?.meal} for {activeCell?.date} {activeCell?.day}</Typography>
                            <form onSubmit={handleDishSubmit}>
                                <FormControl required>
                                    <FormLabel>Dish Name</FormLabel>
                                    <Input sx={{
                                        bgcolor: "white",
                                        color: "black",
                                        border: "px solid green",
                                        width: 300,
                                        mb: 2,
                                    }}
                                        type="text"
                                        placeholder="Enter Dish Name"
                                        name="title"
                                        value={dishName}
                                        onChange={(e) => setDishName(e.target.value)}
                                        autoFocus
                                    />
                                    <Button type="submit" sx={{width: 300, bgcolor: '#f2a541', borderRadius: 33, 
                                        '&:hover': {bgcolor: '#f2a541e7'}
                                    }}>
                                        Add Dish
                                    </Button>
                                </FormControl>
                            </form>
                        </ModalDialog>
                    </Modal>
                </Box>
            </Box>
        </Sheet>
    )
}
export default Mealplanner
// =============== THE END ==============