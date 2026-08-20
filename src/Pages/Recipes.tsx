import { Box, Divider, IconButton, Sheet, Typography } from "@mui/joy"
import Navigationbar from "../Components/Navigationbar";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useEffect, useState } from "react";
import type { DisplayRecipeModel } from "../Components/InterfaceModels";
import api from "../API/api";
import { useNavigate } from "react-router-dom";

function Recipe(){
    const navigate = useNavigate();
    const[displayRecipe, setDisplayRecipe] = useState<DisplayRecipeModel[]>([])

    const DisplayRecipe = async () => {
        try{
            const response = await api.get("/recipes")
            const data = response.data;
            // alert(data.message)
            setDisplayRecipe(data.recipes)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        DisplayRecipe();

    }, [])

    const deleteRecipe = async (id: number) => {
        try{
            const response = await api.delete(`/recipes/${id}`)
            console.log(response.data.message)

            DisplayRecipe();
        } catch(error) {
            console.error(error)
        }
    }

    const handleFavoriteClick = async (id: number) => {

        // Optimistic UI update for instant feedback
        // it flips the state of the button, lightening fast
        // if true -> false; f false -> true........so user thiks the site is very very fast
        setDisplayRecipe((prevRecipes) =>
            prevRecipes.map((recipe) =>
            recipe.id === id ? { ...recipe, is_favorite: !recipe.is_favorite } : recipe
            )
        );
        try{
            const response = await api.post(`/recipes/${id}/favorites`)
            console.log(response.data.message)

            setDisplayRecipe((prevRecipes) =>
                prevRecipes.map((recipe) =>
                    recipe.id === id ? { ...recipe, is_favorite: response.data.is_favorite } : recipe
            ));
            
        } catch (error) {
            // 3. Revert if it fails
            setDisplayRecipe((prevRecipes) =>
                prevRecipes.map((recipe) =>
                    recipe.id === id ? { ...recipe, is_favorite: !recipe.is_favorite } : recipe
            ));
            console.error(error)
        }
    }
    return(
        <Sheet
        sx={{bgcolor: '#faf6ee'}}>
            {/* -------------- Navigation Header Component ------------ */}
            <Navigationbar />

            <Divider sx={{height: 5, mb:2}} />
            {/* --------------- Body Component -------------- */}
            <Box>

                {displayRecipe.length === 0 ? (
                    <Box>
                        <Typography level="body-md" sx={{fontStyle: 'italic', justifySelf: 'center', mt: 5,}}>You haven't added any recipe yet! Add some</Typography>
                    </Box>
                ):(
                    <Box>
                        {displayRecipe.map((recipe) => (
                            <Box key={recipe.id}
                            onClick={() => navigate(`/recipes/${recipe.id}`)}
                            // onClick={() => navigate('/Recipe/id')}
                            sx={{ bgcolor: '#f2cc4163', p: 2, borderRadius: 14, mx: 2, my: 1,
                                display: 'flex', flexDirection: 'row', justifyContent: 'space-between', cursor: 'pointer', // Changes cursor to a hand pointer
                                transition: 'box-shadow 0.2s',
                                '&:hover': {
                                    boxShadow: 'md',
                                }
                            }}>
                                <Box>
                                    <Box sx={{ display: "flex", flexDirection: 'row', gap: 3, mb: 1}}>
                                        <Typography level="h3">{recipe.title}</Typography>
                                        <Typography level="body-sm" sx={{bgcolor: '#f2a541b3', pb: 0.4, pt: 0.6, px: 2, 
                                        color: '#faf6ee', borderRadius: 20, 
                                        }}> {recipe.category}</Typography>
                                        <Typography level="body-sm" sx={{bgcolor: '#e2613aa6', pb: 0.4, pt: 0.6, px: 2, 
                                        color: '#faf6ee', borderRadius: 20, 
                                        }}> {recipe.cuisine}</Typography>
                                    </Box>
                                    <Typography level="body-md" sx={{width: 800, pl: 1}}>
                                        {recipe.description}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Box sx={{display: 'flex', flexDirection: 'row', alignContent: 'center',  gap: 1, mr: 4,}}>
                                        {/* ----------- Favourite Icon --------- */}
                                        <IconButton size="sm"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleFavoriteClick(recipe.id);
                                        }}>
                                            { recipe.is_favorite ? (
                                                <FavoriteIcon color="error" fontSize="small"/>
                                            ) : (
                                                <FavoriteBorderIcon color="error" fontSize="small" />
                                            )}
                                        </IconButton>

                                        <IconButton size="sm"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/recipe/${recipe.id}/edit`)}
                                        }>
                                            <EditIcon fontSize="small" />
                                        </IconButton>

                                        <IconButton size="sm" 
                                        onClick={(e) =>{
                                            e.stopPropagation();
                                            deleteRecipe(recipe.id)}
                                        }>
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                </Box>

                            </Box>
                        ))}
                    </Box>
                )}

                <Box sx={{ bgcolor: '#f2cc4163', p: 2, borderRadius: 14, mx: 2, my: 1,
                    display: 'flex', flexDirection: 'row', justifyContent: 'space-between'
                }}>
                    <Box>
                        <Box sx={{ display: "flex", flexDirection: 'row', gap: 3, mb: 0.2}}>
                            <Typography level="h3">Grilled Chicken Salad</Typography>
                            {/* <Typography sx={{bgcolor: '#f18080bf', width: 70, p: 0.5, borderRadius: 20, }}> category</Typography> */}
                        </Box>
                        <Typography level="body-md" sx={{width: 800,}}>
                            A juicy, flame-kissed grilled chicken breast topped with fresh lettuce, 
                            ripe tomatoes, and creamy mayo, all nestled between toasted, golden-brown buns.
                        </Typography>
                    </Box>
                    <Box>
                        <Box sx={{display: 'flex', flexDirection: 'row', gap: 1, mr: 4,}}>
                            <IconButton size="sm">
                                <FavoriteBorderIcon fontSize="small" />
                            </IconButton>

                            <IconButton size="sm">
                                <EditIcon fontSize="small" />
                            </IconButton>

                            <IconButton size="sm">
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        </Box>
                    </Box>

                </Box>

            </Box>
        </Sheet>
    )
}

export default Recipe