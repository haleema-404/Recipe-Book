import { Avatar, Box, Button, Divider, IconButton, Sheet, Typography } from "@mui/joy";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import KitchenIcon from "@mui/icons-material/Kitchen";
import StoreIcon from "@mui/icons-material/Store";
import AddIcon from "@mui/icons-material/Add";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { useAuth } from "../Components/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import React from "react";

// const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
const mealType = ["Breakfast", "Lunch", "Dinner"]

function Mealplanner(){

    const {logout} = useAuth();
    const navigate = useNavigate();

    const [currentDate, setCurrentDate] = useState(new Date());

    // Helper to get the 7 days of the current week based on currentDate
    const getWeekDays = (date: Date) => {
        const start = new Date(date);
        const day = start.getDay();
        const diff = start.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Monday start
        start.setDate(diff);

        return Array.from({ length: 7 }).map((_, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        return d;
        });
    };

    const weekDays = getWeekDays(currentDate);

    return(
        <Sheet> 
            {/* Nav Bar */}
            <Box sx={{
                display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, zIndex: 1000, bgcolor: '#faf6ee'
                // border: 'solid 1px black',
            }}>

                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',p: 0.5, 
                    // border: 'solid 1px red',
                }}>
                    <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize: 43, ml: 6, color: '#2e332a',}}>DishDiary</Typography>
                    <Avatar/>
                </Box>

                {/* Header 2.0 */}
                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',px: 2, py: 1, mb: 2,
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

                <Divider sx={{height: 5, mb:1}} />
                
            </Box>

            {/* Main */}
            <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, mx: 2, }}>
                    <IconButton
                        variant="outlined"
                        size="sm"
                        onClick={() => {
                        const prev = new Date(currentDate);
                        prev.setDate(prev.getDate() - 7);
                        setCurrentDate(prev);
                        }}
                    >
                        <ChevronLeftIcon />
                    </IconButton>
                    <Typography level="h3">August</Typography>
                    {/* <Typography level="h3">{monthName}</Typography> */}
                    <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="outlined" size="sm" onClick={() => setCurrentDate(new Date())}>
                        Today
                    </Button>
                    
                    <IconButton
                        variant="outlined"
                        size="sm"
                        onClick={() => {
                        const next = new Date(currentDate);
                        next.setDate(next.getDate() + 7);
                        setCurrentDate(next);
                        }}
                    >
                        <ChevronRightIcon />
                    </IconButton>
                    </Box>
                </Box>

                {/* Grid Matrix */}
                <Box
                    sx={{
                    display: 'grid',
                    gridTemplateColumns: `140px repeat(7, minmax(150px, 1fr))`,
                    gap: 1,
                    minWidth: 900,
                    mx: 2
                    }}
                >
                    {/* Top-Left Corner Header */}
                    <Box sx={{ p: 2, }}>
                        <Typography level="h4" fontSize='sm'>Meal / Day</Typography>
                    </Box>

                    {/* Day Headers */}
                    {weekDays.map((day, idx) => (
                    <Box key={idx} sx={{ px: 1.5, py: 1, textAlign: 'center', bgcolor: '#f2cc4163', borderRadius: 'sm' }}>
                        <Typography level="title-sm">
                            {day.toLocaleDateString('en-PK', { weekday: 'long' })}
                        </Typography>
                        <Typography level="body-xs" textColor="text.tertiary">
                            {day.toLocaleDateString('en-PK', { month: 'numeric', day: 'numeric', year: 'numeric' })}
                        </Typography>
                    </Box>
                    ))}

                    {mealType.map((meal) => (
                    <React.Fragment key={meal}>
                        {/* Y-Axis Sidebar Label */}
                        <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            p: 2,
                            fontWeight: 'bold',
                            bgcolor: '#f2a541b3',
                            borderRadius: 'sm',
                        }}
                        >
                        {meal}
                        </Box>

                        {/* Date-Meal Cells */}
                        {weekDays.map((day, idx) =>{
                            const dateStr = day.toISOString().split('T')[0];
                            return (
                                <Box key={idx} 
                                // onClick={() => handleOpenRecipeCard(dateStr, meal)}

                                sx={{border: "1px dashed grey", borderRadius: 10, minHeight: 118, 
                                    display: 'flex', flexDirection: 'column', cursor: 'pointer',
                                    '&:hover': {border: '1px dashed black'}
                                }}>
                                    {/* What if we put the onclick attribute on the box and not the button */}
                                    {/* Assinged recipe card */}
                                    <Button 
                                    sx={{ justifyContent: 'flex-start', color: 'black', bgcolor: 'transparent', m: 'auto', borderRadius: 10,
                                        '&:hover': {bgcolor: 'transparent'}
                                    }}
                                    // onClick={() => handleOpenRecipeSelector(dateStr, meal.id)}
                                    >
                                        +
                                    </Button>
                                </Box>
                            );
                        })}
                        </React.Fragment>
                    ))}

                </Box>

            </Box>
        </Sheet>
    )
}
export default Mealplanner