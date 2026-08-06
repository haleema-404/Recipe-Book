import { Avatar, Box, Button, FormControl, Input, Sheet, Typography } from "@mui/joy"
import KitchenIcon from '@mui/icons-material/Kitchen';
import StoreIcon from '@mui/icons-material/Store';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';

function Recipe(){
    return(
        <Sheet>
            {/* Header */}
            <Box sx={{
                display: 'flex', flexDirection: 'column',
                border: 'solid 1px black',
            }}>
                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between',
                    p: 0.5, border: 'solid 1px red',
                }}>
                    <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize: 43, ml: 6,}}>DishDiary</Typography>
                    <Avatar/>
                </Box>
                {/* Header 2.0 */}
                <Box sx={{
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between', p: 2, border: 'solid 1px green',
                }}>
                    {/* 2.0 LEFT */}
                    <Box sx={{
                        display: 'flex', flexDirection: 'row', gap: 2,
                    }}>
                        <Button size="sm" startDecorator={<KitchenIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#99d97d', border: "solid 1.5px #5a9140", borderRadius: 60, color: '#40682e',
                            '&:hover': {bgcolor: '#99d97d', boxShadow: '0px 2px 10px rgba(38, 62, 28, 0.4)', }
                        }}> 
                        Meals
                        </Button>
                        <Button size="sm" startDecorator={<StoreIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#99d97d', border: "solid 1.5px #5a9140", borderRadius: 60, color: '#40682e',
                            '&:hover': {bgcolor: '#99d97d', boxShadow: '0px 2px 10px rgba(38, 62, 28, 0.4)', }
                        }}> 
                        Shopping List
                        </Button>
                    </Box>
                        {/* 2.0 RIGHT */}
                    <Box sx={{
                        display: 'flex', flexDirection: 'row', gap: 2,
                    }}>
                        <FormControl>
                        <Input
                            startDecorator={<SearchIcon />}
                            sx={{
                                bgcolor: "#f1eeee",
                                color: "black",
                                boxShadow: 'none',
                            }}
                            placeholder="Search your Recipe"
                            type="search"
                            // value={searchVal}
                            // onChange{}
                        />
                        </FormControl>

                        <Button size="sm"
                        sx={{
                            bgcolor: '#99d97d', border: "solid 1.5px #5a9140", borderRadius: 60, width: 30, height: 30, color: '#40682e',
                            '&:hover': {bgcolor: '#99d97d', boxShadow: '0px 2px 10px rgba(38, 62, 28, 0.4)', }
                        }}>
                        <TuneIcon sx={{fontSize: 18}} />
                        </Button>

                        
                        <Button size="sm" startDecorator={<AddIcon sx={{fontSize: 18}} />} 
                        sx={{
                            bgcolor: '#99d97d', border: "solid 1.5px #5a9140", borderRadius: 60, color: '#40682e',
                            '&:hover': {bgcolor: '#99d97d', boxShadow: '0px 2px 10px rgba(38, 62, 28, 0.4)', }
                        }}> 
                        Add Recipe
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Sheet>
    )
}

export default Recipe