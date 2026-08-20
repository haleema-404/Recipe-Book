import { Box, IconButton, Sheet, Typography } from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteIcon from "@mui/icons-material/Delete";
import Navigationbar from "../Components/Navigationbar";
import api from "../API/api";
import { useEffect, useState } from "react";
import { type DisplayRecipeModel } from "../Components/InterfaceModels";
import { useNavigate } from "react-router-dom";

function Favourites(){

    const [favoriteDisplay, setFavoriteDisplay] = useState<DisplayRecipeModel[]>([])
    const navigate = useNavigate();
    const displayFavoriteRecipes = async () => {
        try{
            const response = await api.get("/favorites")
            const data = response.data;
            // alert(data.message)
            setFavoriteDisplay(data.recipes)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        displayFavoriteRecipes();
        
    }, [])

    const deleteRecipe = async (id: number) => {
        try{
            const response = await api.delete(`/recipes/${id}`)
            console.log(response.data.message)

            displayFavoriteRecipes();
        } catch(error) {
            console.error(error)
        }
    }

    const handleFavoriteClick = async (id: number) => {
        // since they all are already favorited
        try{
            const response = await api.post(`/recipes/${id}/favorites`)
            console.log(response.data.message)

            // if user clicks and it gets unfavorite (if that's a word)
            //  then it no longer stays in the view
            if(!response.data.is_favorite){
                setFavoriteDisplay((prevRecipes) =>
                    prevRecipes.filter((recipe) =>
                        recipe.id !== id));
            }
        } catch (error) {
            console.error(error)
        }
    }

    return(
        <Sheet sx={{bgcolor: '#faf6ee'}}>
            <Navigationbar />

            <Box sx={{pb: 8}}>

                {favoriteDisplay.length === 0 ? (
                    <Box>
                        <Typography level="body-md" sx={{fontStyle: 'italic', justifySelf: 'center', mt: 5,}}>You haven't added any recipe to favorites yet!</Typography>
                    </Box>
                ):( 
                    <Box>
                        {favoriteDisplay.map((recipe) => (
                            <Box key={recipe.id}
                            onClick={() => navigate(`/recipes/${recipe.id}`)}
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
                                        <IconButton size="md"
                                        sx={{ '&:hover': {bgcolor: '#f0f4f86e'}, }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleFavoriteClick(recipe.id);
                                        }}>
                                            { recipe.is_favorite ? (
                                                <FavoriteIcon fontSize="medium" sx={{color: "#e2603a"}}/>
                                            ) : (
                                                <FavoriteBorderIcon fontSize="medium" sx={{color: "#e2603a"}} />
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

            </Box>

        </Sheet>
    )
}
export default Favourites