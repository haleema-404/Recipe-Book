import { Box, Button, FormControl, FormLabel, Input, Select, Sheet, Typography, Option, Textarea, } from "@mui/joy";
// import DinnerDiningOutlinedIcon from '@mui/icons-material/DinnerDiningOutlined';
import ImageUpload from "../Components/ImageUpload";
import { useNavigate } from "react-router-dom";
import picture from "../Images/picture.jpg"
import { useState } from "react";
import { type RecipeDataModel } from "../Components/InterfaceModels";

function Addrecipe(){
    const navigate = useNavigate();
    const [recipeData, setRecipeData] = useState<RecipeDataModel>({
        title: "",
        description: "",
        cusine: "",
        category: "",
        prepTime: '',
        cookTime: '',
        servings: '',
        difficulty: "",
        image: "",
    })

    return(
        <Sheet
        sx={{ 
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            // bgcolor: "#faf6ee",
            height: '100vh',
        }}>

            {/* SIDE BAR */}
            <Box sx={{ width: 320, px: 2,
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
                    textShadow: '0px 4px 20px rgba(0, 0, 0, 0.8)'
                }}>DishDiary</Typography>
                <Typography level="h4" sx={{fontSize: 25, ml: 3, color: '#faf6ee', textShadow: '0px 4px 20px rgba(0, 0, 0, 0.49)'
                    }} >What are we cooking today?
                </Typography>

                <Box sx={{mt: 48, }}>
                    <Typography sx={{ color: '#faf6ee', ml: 4, textShadow: '0px 4px 20px rgba(0, 0, 0, 0.49)'}}> Not cooking? </Typography>
                    <Button onClick={()=> navigate('/Homepage')} sx={{mt: 1, width: 150, bgcolor: '#ccc9c92f', border: 'solid 1px #ffffff95',
                        '&:hover': {bgcolor: '#ccc9c95c'}, 
                    }}>Go Back </Button>
                </Box>
            </Box>

            <Box sx={{display: 'flex', flexDirection: 'column', alignItems: 'center', mx: 'auto',
                gap: 3, height: '99vh',}}>
                <Typography level="h3" sx={{justifySelf: 'center', my: 1,}}>Create Your Dish</Typography>
                <form >
                    <FormControl required
                    sx={{mb: 2,}} >
                        <FormLabel>What is the dish called?</FormLabel>
                        <Input type='text' placeholder='Enter Dish Title' 
                        name='title'
                        value={recipeData.title}
                        // onChange={}
                        />
                    </FormControl>

                    <FormControl
                    sx={{mb: 2,}}  >
                        <FormLabel>How would you describe it?</FormLabel>
                        <Textarea minRows={3}
                            placeholder="Description"
                            name="description"
                            value={recipeData.description}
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
                                value={recipeData.cusine}
                                required
                                sx={{ minWidth: 290 }}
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
                                value={recipeData.category}
                                required
                                sx={{ minWidth: 290 }}
                                >
                                <Option value="breakfast">Breakfast</Option>
                                <Option value="lunch">Lunch</Option>
                                <Option value="dinner">Dinner</Option>
                                <Option value="snacks">Snacks</Option>
                                <Option value="brunch">Brunch</Option>
                            </Select>
                        </FormControl>
                    </Box>
                    <Box sx={{
                        display: 'flex', gap: 3
                    }}>
                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Prep-Time(in min)</FormLabel>
                            <Input type='number' placeholder='Preparation Time, e.g. 30' 
                            name='prepTime'
                            value={recipeData.prepTime}
                            // onChange={}]
                            sx={{minWidth: 290}}
                            />
                        </FormControl>

                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Cook-Time(in min)</FormLabel>
                            <Input type='number' placeholder='Cooking Time, e.g. 60' 
                            name='cookTime'
                            value={recipeData.cookTime}
                            // onChange={}
                            sx={{minWidth: 290}}
                            />
                        </FormControl>
                    </Box>

                    <Box sx={{
                        display: 'flex', gap: 3
                    }}>
                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Servings</FormLabel>
                            <Input type='number' placeholder='How many people it serves?' 
                            name='servings'
                            value={recipeData.servings}
                            // onChange={}
                            sx={{minWidth: 290,}}
                            />
                        </FormControl>

                        <FormControl required
                        sx={{mb: 2,}} >
                            <FormLabel>Difficulty</FormLabel>
                            <Select
                                placeholder="Select the difficulty"
                                name="difficulty"
                                value={recipeData.difficulty}
                                required
                                sx={{ minWidth: 290 }}
                                >
                                <Option value="easy">Easy</Option>
                                <Option value="medium">Medium</Option>
                                <Option value="hard">Hard</Option>
                            </Select>
                        </FormControl>
                    </Box>

                    {/* Component Imported */}
                    <ImageUpload />

                    <Button 
                    // type="submit"
                    onClick={()=>navigate("/AddRecipe/Instructions")}
                    sx={{ alignSelf: 'center',
                        width: 610, my: 6, borderRadius: 100, bgcolor: '#f2a541',
                        '&:hover': {bgcolor: 'rgba(242, 165, 65, 0.95)'}
                    }}
                    > Start Cooking</Button>
                    
                </form>
            </Box>
            
        </Sheet>
    )
}
export default Addrecipe