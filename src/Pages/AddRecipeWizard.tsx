import { useState } from "react";
import type { RecipeDataModel } from "../Components/InterfaceModels";
// import { useNavigate } from "react-router-dom";
import CookingDetails from "../Components/CookingDetails";
import RecipeDetailForm from "../Components/RecipeDetailForm";

function AddRecipeWizard() {
  // const navigate = useNavigate();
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
        // try {
        // const response = await fetch('/api/recipes', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(recipeData),
        // });
        // if (!response.ok)
        //     throw new Error('Failed to save recipe');
        // alert('Recipe successfully created!');
        // navigate("/Homepage")
        // } catch (error) {
        // console.error(error);
        // }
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
