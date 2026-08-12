import { useState } from "react";
import type { RecipeDataModel } from "../Components/InterfaceModels";
import { useNavigate } from "react-router-dom";
import CookingDetails from "../Components/CookingDetails";
import RecipeDetailForm from "../Components/RecipeDetailForm";
import api from "../API/api";

function AddRecipeWizard() {
    const navigate = useNavigate();
    const [activeStep, setActiveStep] = useState(0);

    const [recipeData, setRecipeData] = useState<RecipeDataModel>({
        title: "",
        description: "",
        cuisine: "",
        category: "",
        prepTime: "",
        cookTime: "",
        servings: "",
        difficulty: "",
        image: "",
        ingredients: [],
        instructions: [],
    });

    // Helper to update specific fields from any step
    const updateRecipeData = (fields: Partial<RecipeDataModel>) => {
        setRecipeData((prev) => ({ ...prev, ...fields }));
    };

    // Final submit function called ONLY on Page 2
    const handleFinalSubmit = async () => {

        console.log("Submitted")
        
        try{
            const payload = {
                title: recipeData.title,
                description: recipeData.description,
                cuisine: recipeData.cuisine,
                category: recipeData.category,
                prep_time: recipeData.prepTime,
                cook_time: recipeData.cookTime,
                servings: recipeData.servings,
                difficulty: recipeData.difficulty,
                image_path: recipeData.image,
                ingredients: recipeData.ingredients,
                instructions: recipeData.instructions
            }
            console.log("PAYLOAD: ", payload);
            const response = await api.post("/recipes", payload)
            console.log(response.data)

            alert('Recipe successfully created!');
            setRecipeData({
                title: "",
                description: "",
                cuisine: "",
                category: "",
                prepTime: "",
                cookTime: "",
                servings: "",
                difficulty: "",
                image: "",
                ingredients: [],
                instructions: [],
            })
            navigate("/Homepage")
        } catch (error) {
            console.error(error)
        }
    };
    return (
        <>
        {activeStep === 0 && (
            <RecipeDetailForm
            recipeData={recipeData}
            onUpdate={updateRecipeData}
            onNext={() => setActiveStep(1)}
            />
        )}

        {activeStep === 1 && (
            <CookingDetails
            data={recipeData}
            onUpdateIngredients={(ingredients) =>
                updateRecipeData({ ingredients })
            }
            onUpdateInstructions={(instructions) =>
                updateRecipeData({ instructions })
            }
            onBack={() => setActiveStep(0)}
            onSubmit={handleFinalSubmit}
            />
        )}
        </>
    );
}

export default AddRecipeWizard;
