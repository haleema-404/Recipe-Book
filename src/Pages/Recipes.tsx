import { Avatar, Box, Button, Divider, FormControl, IconButton, Input, Sheet, Typography } from "@mui/joy"
import Navigationbar from "../Components/Navigationbar";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function Recipe(){
    // const navigate = useNavigate();
    return(
        <Sheet
        sx={{bgcolor: '#faf6ee'}}>
            {/* -------------- Navigation Header Component ------------ */}
            <Navigationbar />

            <Divider sx={{height: 5, mb:2}} />
            {/* --------------- Body Component -------------- */}
            <Box>
                <Box sx={{ bgcolor: '#f2cc418b', p: 2, borderRadius: 14}}>
                    <Box sx={{ display: "flex", flexDirection: 'row', gap: 3, mb: 0.2}}>
                        <Typography level="h3">Grilled Chicken Salad</Typography>
                        <Typography sx={{bgcolor: '#f18080bf', width: 70, p: 0.5, borderRadius: 20, }}> category</Typography>
                    </Box>
                    <Box sx={{display: 'flex', flexDirection: 'row', justifyContent: 'space-between', p: 1,}}>
                        <Typography sx={{width: 800,}}>A juicy, flame-kissed grilled chicken breast topped with fresh lettuce, ripe tomatoes, and creamy mayo, all nestled between toasted, golden-brown buns.</Typography>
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