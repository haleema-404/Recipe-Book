import { Box, Button, FormControl, FormLabel, Input, Select, Sheet, Typography, Option, Textarea, } from "@mui/joy";
// import DinnerDiningOutlinedIcon from '@mui/icons-material/DinnerDiningOutlined';
import ImageUpload from "../Components/ImageUpload";
import { useNavigate } from "react-router-dom";

function Addrecipe(){
    const navigate = useNavigate();
    return(
        <Sheet
        sx={{ 
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            mx: 'auto',
            mt: 5,
            // bgcolor: "#6d4c0e",
            width: 850,
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)',

        }}>

            {/* LEFT SIDE BAR */}
            <Box sx={{ width: 280, px: 2,height: 628,
                bgcolor: '#5a9140',
                display: 'flex',
                flexDirection: 'column',
                alignItems:'center',
            }}>
                <Typography level="h2" fontFamily={"'Vollkorn SC', serif"} sx={{fontSize: 35,mt: 13, mb: 3, mr: 2, color: '#faf6ee',}}>DishDiary</Typography>
            <Typography level="h4" sx={{fontSize: 25, ml: 3, color: '#faf6ee',
                }} >What are we cooking today?
            </Typography>

            <Box sx={{mt: 33, }}>
                <Typography sx={{ color: '#faf6ee', ml: 4,}}> Plan Cancel? </Typography>
                <Button onClick={()=> navigate('/Homepage')} sx={{mt: 1, width: 150, bgcolor: '#ccc9c92f', border: 'solid 1px #ffffff95',
                        '&:hover': {bgcolor: '#ccc9c95c'}, 
                }}>Go Back </Button>
            </Box>
            
                {/* <DinnerDiningOutlinedIcon sx={{
                    fontSize: 67,
                }}/> */}
            </Box>

            <Box sx={{ width: 490, p: 3}}>
                <form >
                    <FormControl required
                    sx={{mb: 2,}} >
                        <FormLabel>Title</FormLabel>
                        <Input type='text' placeholder='Name your dish' 
                        name='title'
                        // value={}
                        // onChange={}
                        />
                    </FormControl>

                    <FormControl
                    sx={{mb: 2,}}  >
                        <FormLabel>Description</FormLabel>
                        <Textarea minRows={2}
                            placeholder="Describe your dish"
                            name="description"
                            // value={}
                            // onChange={}
                        />
                    </FormControl>

                    <Box sx={{
                        display: 'flex', gap: 3
                    }}>
                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Cuisine</FormLabel>
                            <Select
                                placeholder="Select the cuisine"
                                name="cuisine"
                                required
                                sx={{ minWidth: 230 }}
                                >
                                <Option value="south-asian">South Asian</Option>
                                <Option value="pakistani">Pakistani</Option>
                                <Option value="turkish">Turkish</Option>
                                <Option value="chinese">Chinese</Option>
                                <Option value="notdiscovered">Not discovered yet</Option>
                            </Select>
                        </FormControl>

                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Category</FormLabel>
                            <Select
                                placeholder="Select your category"
                                name="category"
                                required
                                sx={{ minWidth: 230 }}
                                >
                                <Option value="breakfast">Breakfast</Option>
                                <Option value="lunch">Lunch</Option>
                                <Option value="dinner">Dinner</Option>
                                <Option value="snacks">Snacks</Option>
                                <Option value="brunch">Brunch</Option>
                            </Select>
                        </FormControl>
                    </Box>

                    <FormControl required
                    sx={{mb: 2,}} >
                        <FormLabel>Prep-Time(in min)</FormLabel>
                        <Input type='' placeholder='Preparation Time, e.g. 30min' 
                        name='prep-time'
                        // value={}
                        // onChange={}
                        />
                    </FormControl>

                    <FormControl required
                    sx={{mb: 2,}} >
                        <FormLabel>Cook-Time(in min)</FormLabel>
                        <Input type='number' placeholder='Cooking Time, e.g. 60 min' 
                        name='cook-time'
                        // value={}
                        // onChange={}
                        />
                    </FormControl>
                    <FormControl required
                    sx={{mb: 2,}} >
                        <FormLabel>Servings</FormLabel>
                        <Input type='number' placeholder='How many people it serves?' 
                        name='serving'
                        // value={}
                        // onChange={}
                        />
                    </FormControl>
                    {/* Component Imported */}
                    <ImageUpload />

                    <Button type="submit"
                    sx={{mt: 2, width: 490, bgcolor: '#5a9140', '&:hover': {bgcolor: '#5a9140ed',} }}
                    > Next Step</Button>
                    
                </form>
            </Box>
            
        </Sheet>
    )
}
export default Addrecipe