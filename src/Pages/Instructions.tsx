import { Box, Button, FormControl, FormLabel, Input, Select, Sheet, Typography, Option, Textarea, Divider, } from "@mui/joy";
import AddIcon from "@mui/icons-material/Add";
import picture from "../Images/picture.jpg";
// import { useNavigate } from "react-router-dom";

function Instructions(){
    // const navigate = useNavigate();
    return(
        <Sheet
        sx={{ 
            display: 'flex',
            flexDirection: 'row',
            // justifyContent: 'center',
            alignItems: 'center',
            gap: 3,
            // bgcolor: "#6d4c0e",
            // width: 800,
            height: '100vh',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)',
        }}>
            {/* SIDE BAR */}
            <Box sx={{ width: 230, px: 2,
            height: '100vh',
                // bgcolor: '#5a9140',
                backgroundImage: `url(${picture})`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: 'cover',
                display: 'flex',
                flexDirection: 'column',
                alignItems:'center',
            }}>
                <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize:35,mt: 13, mb: 3, mr: 2, color: '#faf6ee',
                    textShadow: '0px 4px 20px rgba(0, 0, 0, 0.95)'
                }}>DishDiary</Typography>
                <Typography level="h4" sx={{fontSize: 25, ml: 3, color: '#faf6ee', textShadow: '0px 4px 20px rgba(0, 0, 0, 0.49)'
                    }} >What are we cooking today?
                </Typography>

                {/* <Box sx={{mt: 48, }}>
                    <Typography sx={{ color: '#faf6ee', ml: 4,}}> Plan Cancel? </Typography>
                    <Button onClick={()=> navigate('/Homepage')} sx={{mt: 1, width: 150, bgcolor: '#ccc9c92f', border: 'solid 1px #ffffff95',
                            '&:hover': {bgcolor: '#ccc9c95c'}, 
                    }}>Go Back </Button>
                </Box> */}
            </Box>
            
            {/* --------- MAIN AREA -------- */}
            <Box sx={{display: 'flex', flexDirection: 'column', justifyContent: 'space-between', 
                alignItems: 'center', 
                gap: 3, height: '99vh',}}>
                
                <Box sx={{display: 'flex', flexDirection: 'row', gap: 2, height: '100vh',
                }}>
                    {/* INGREDIENTS LIST */}
                    <Box sx={{width: 575}}>
                        <Typography level="h3" sx={{justifySelf: 'center', mb: 2, mt: 1,}}>Select ingredients for your dish</Typography>
                        {/* Displaying ingredients */}
                        <Box sx={{maxHeight: 350, overflow: 'auto' }}>
                            <Typography level="h4" fontSize={'sm'}>ingredints Added:</Typography>
                            <Box sx={{display: "flex", flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', px: 2, m: 1,
                                borderRadius: 8, bgcolor: '#97b2ad', }}>
                                <Typography sx={{color: '#faf6ee'}}>Onion-2-medium</Typography>
                                <Box>
                                    <Button sx={{bgcolor: '#97b2ad', '&:hover': {bgcolor: '#5b84a3'}}} >Edit</Button>
                                    <Button sx={{bgcolor: '#97b2ad', '&:hover': {bgcolor: '#5b84a3'}}} >X</Button>
                                </Box>
                            </Box>
                            <Box sx={{display: "flex", flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', px: 2, m: 1,
                                borderRadius: 8, bgcolor: '#97b2ad', }}>
                                <Typography sx={{color: '#faf6ee'}}>Onion-2-medium</Typography>
                                <Box>
                                    <Button sx={{bgcolor: '#97b2ad', '&:hover': {bgcolor: '#5b84a3'}}} >Edit</Button>
                                    <Button sx={{bgcolor: '#97b2ad', '&:hover': {bgcolor: '#5b84a3'}}} >X</Button>
                                </Box>
                            </Box>
                            
                            
                        </Box>
                        <Divider sx={{my: 2}}/>

                        <Box sx={{mx: 1}}>
                            <Typography sx={{fontWeight: 'bold', fontSize: 14}}>Add Ingridient</Typography>

                            <FormControl required
                            sx={{mb: 1,}} >
                                <FormLabel>Name</FormLabel>
                                <Input type='text' placeholder='Ingridient Name' 
                                name='name'
                                // value={}
                                // onChange={}
                                />
                            </FormControl>

                            <Box
                            sx={{ display: 'flex', flexDirection: 'row', gap: 1,}}>
                                <FormControl required
                                sx={{mb: 1, minWidth: 275}} >
                                    <FormLabel>Quantity</FormLabel>
                                    <Input type='number' placeholder='Required quantity' 
                                    name='quantity'
                                    // value={}
                                    // onChange={}
                                    />
                                </FormControl>
                                <FormControl required
                                sx={{mb: 1,}} >
                                    <FormLabel>Unit</FormLabel>
                                    <Select
                                        placeholder="Select appropriate unit"
                                        name="unit"
                                        required
                                        sx={{ minWidth: 275 }}
                                        >
                                        <Option value="cup">Cup</Option>
                                        <Option value="tbsp">Tbsp</Option>
                                        <Option value="tsp">Tsp</Option>
                                        <Option value="pieces">Pieces</Option>
                                        <Option value="litre">Litre</Option>
                                        <Option value="gram">Gram</Option>
                                        <Option value="small">Small</Option>
                                        <Option value="medium">Medium</Option>
                                        <Option value="large">Large</Option>
                                    </Select>
                                </FormControl>
                            </Box>
                        </Box>
                        <Button sx={{m: 1, width: 558, bgcolor: '#e2603a', '&:hover': {bgcolor: 'rgba(226, 97, 58, 0.9)'}}}> <AddIcon sx={{fontSize: 16}} />Add Ingredients</Button>
                    </Box>

                    <Divider orientation="vertical"/>
                    {/* INSTRUCTION LIST */}
                    <Box sx={{width: 575}}>
                        <Typography level="h3" sx={{justifySelf: 'center', mb: 2, mt: 1}}>Add the Steps to cook it right</Typography>
                        {/* Displaying instructions */}
                        <Box sx={{maxHeight: 350, overflow: 'auto' }}>
                            <Typography level="h4" fontSize={'sm'}>Instructions:</Typography>
                            <Box sx={{display: "flex", flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', px: 2, m: 1,
                                borderRadius: 8, bgcolor: '#a9d18e', }}>
                                <Typography sx={{color: '#faf6ee'}}>Add water in the pan and boil it</Typography>
                                <Box>
                                    <Button sx={{bgcolor: '#a9d18e', '&:hover': {bgcolor: '#a9d18e'}}} >Edit</Button>
                                    <Button sx={{bgcolor: '#a9d18e', '&:hover': {bgcolor: '#a9d18e'}}} >X</Button>
                                </Box>
                            </Box>
                            <Box sx={{display: "flex", flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', px: 2, m: 1,
                                borderRadius: 8, bgcolor: '#a9d18e', }}>
                                <Typography sx={{color: '#faf6ee'}}>Add water in the pan and boil it</Typography>
                                <Box>
                                    <Button sx={{bgcolor: '#a9d18e', '&:hover': {bgcolor: '#a9d18e'}}} >Edit</Button>
                                    <Button sx={{bgcolor: '#a9d18e', '&:hover': {bgcolor: '#a9d18e'}}} >X</Button>
                                </Box>
                            </Box>
                        </Box>
                        <Divider sx={{my: 2}} />

                        <Box sx={{mx: 1}}>
                            <Typography sx={{fontWeight: 'bold', fontSize: 14}}>Add Instructions</Typography>

                            <FormControl required
                            sx={{mb: 1,}} >
                                <FormLabel>Step 1</FormLabel>
                                <Input type='text' placeholder='Instructions' 
                                name='steps'
                                // value={}
                                // onChange={}
                                />
                            </FormControl>
                            <FormControl
                            sx={{mb: 1,}} >
                                <FormLabel>Step 1</FormLabel>
                                <Input type='text' placeholder='Instructions' 
                                name='steps'
                                // value={}
                                // onChange={}
                                />
                            </FormControl>
                        </Box>
                        <Button sx={{m: 1, width: 558, bgcolor: '#e2603a', '&:hover': {bgcolor: 'rgba(226, 97, 58, 0.9)'}}}> <AddIcon sx={{fontSize: 16}} />Add Ingredients</Button>
                    </Box>
                </Box>
                {/* SAVE BUTTON */}
                <Box>
                    <Button
                    sx={{ alignSelf: 'center',
                        width: 1220, mb: 2, borderRadius: 100, bgcolor: '#f2a541',
                        '&:hover': {bgcolor: "#f2a541f2"}
                    }}>Save Changes</Button>
                </Box>
            </Box>
            
        </Sheet>
    )
}
export default Instructions