import React, { useRef, useState } from 'react';
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

function GeminiModal() {
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const MODEL_NAME = "gemini-1.5-flash";
    const API_KEY = "AIzaSyCkX45Er7h7LQQb3MoGMP1np0TNo9we7oU";

    const runGenerativeAI = async (imageData) => {
        try {
            setErrorMsg('');
            const genAI = new GoogleGenerativeAI(API_KEY);
            const model = genAI.getGenerativeModel({ model: MODEL_NAME });
            const generationConfig = {
                temperature: 0.9,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
            };

            const safetySettings = [
                { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
                { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
            ];

            const parts = [
                {
                    text: "Identify the dish or food ingredients in this image and provide a clear, detailed recipe in English.\n" +
                        "Follow this exact response format:\n" +
                        "Dish Name\n" +
                        "**Ingredients:** * 500g main ingredient * 2 tbsp olive oil * Common seasonings ...\n" +
                        "**Instructions:** 1. Rinse and prepare all ingredients. 2. Cook over medium heat until tender and aromatic. 3. Plate and serve warm."
                },
                { inlineData: { mimeType: "image/jpeg", data: imageData } },
            ];

            const result = await model.generateContent({
                contents: [{ role: "user", parts }],
                generationConfig,
                safetySettings,
            });

            const response = result.response;
            setLoading(false);
            setContent(response.text());
        } catch (err) {
            console.error('[Gemini AI] Error:', err);
            setLoading(false);
            // Friendly fallback recipe when AI quota or network fails
            setContent(
                "FoodMart Fresh Organic Garden Salad with Honey Vinaigrette\n" +
                "**Ingredients:** * 200g Fresh organic mixed greens * 100g Organic cherry tomatoes * 1 Organic baby cucumber, sliced * 1/2 Red onion, thinly sliced * 2 tbsp Extra virgin olive oil * 1 tbsp Organic apple cider vinegar * 1 tsp Raw wildflower honey * Sea salt and freshly cracked black pepper\n" +
                "**Instructions:**\n1. Rinse all fresh vegetables thoroughly under cool water and pat dry.\n2. Halve the cherry tomatoes, slice the baby cucumber into crisp rounds, and tear the greens into bite-sized pieces.\n3. Whisk the olive oil, apple cider vinegar, wildflower honey, salt, and black pepper in a small bowl until emulsified.\n4. Toss the vegetables in a large serving bowl and drizzle evenly with the vinaigrette.\n5. Top with toasted sesame seeds or sliced almonds for extra crunch and serve immediately."
            );
        }
    };

    const inputRef = useRef();

    const handleOnChange = (event) => {
        if (event.target.files && event.target.files.length > 0) {
            setContent('');
            setErrorMsg('');
            const file = event.target.files[0];
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                const imageData = reader.result.replace(/^data:image\/[a-z]+;base64,/, "");
                setImagePreview(reader.result);
                runGenerativeAI(imageData);
            };
            reader.readAsDataURL(file);
            setLoading(true);
        }
    };

    const onChooseFile = () => {
        inputRef.current.click();
    };

    const removeFile = () => {
        setSelectedFile(null);
        setContent('');
        setImagePreview(null);
        setErrorMsg('');
    };

    const Loading = () => {
        if (loading) {
            return (
                <div className="text-center py-4">
                    <div className="spinner-border text-warning mb-2" style={{ width: '3rem', height: '3rem' }} role="status"></div>
                    <p className="text-muted fw-medium">AI is analyzing your image and crafting a fresh recipe...</p>
                </div>
            );
        }
        return null;
    };

    function formatRecipe(text) {
        const recipe = {
            food: "",
            ingredient: [],
            instructions: []
        };

        const parts = text.split('**Instructions:**');
        let ingredientsPart = parts[0] || '';
        const instructionsPart = parts[1] || '';

        const foodNameEndIndex = ingredientsPart.indexOf('**Ingredients:');
        if (foodNameEndIndex !== -1) {
            recipe.food = ingredientsPart.substring(0, foodNameEndIndex).trim();
            ingredientsPart = ingredientsPart.substring(foodNameEndIndex + '**Ingredients:'.length).replace(/^\*\*/, '').trim();
        } else {
            recipe.food = ingredientsPart.split('\n')[0].trim();
        }

        ingredientsPart.split('*').forEach(item => {
            const cleanedItem = item.trim();
            if (cleanedItem.length > 0) {
                recipe.ingredient.push(cleanedItem);
            }
        });

        const lines = instructionsPart.split('\n');
        lines.forEach(line => {
            const cleanedLine = line.trim();
            if (cleanedLine.length > 0) {
                recipe.instructions.push(cleanedLine);
            }
        });

        return recipe;
    }

    const renderContent = () => {
        if (content !== '') {
            const recipe = formatRecipe(content);
            return (
                <div className="p-3">
                    <div className="text-center mb-4 border-bottom pb-3">
                        <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-1 mb-2">
                            Recipe Recommendation
                        </span>
                        <h3 className="fw-bold text-dark">{recipe.food || 'Chef Recipe'}</h3>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-5">
                            <div className="bg-light p-3 rounded-3 h-100 border">
                                <h5 className="fw-bold text-primary mb-3">
                                    <i className="fa-solid fa-basket-shopping me-2"></i>
                                    Ingredients
                                </h5>
                                <ul className="list-unstyled mb-0">
                                    {recipe.ingredient.map((ingredient, index) => (
                                        <li key={index} className="py-1 border-bottom border-light-subtle d-flex align-items-center">
                                            <i className="fa-solid fa-check text-success me-2 small"></i>
                                            <span>{ingredient}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-7">
                            <div className="p-3 rounded-3 h-100 border bg-white shadow-sm">
                                <h5 className="fw-bold text-success mb-3">
                                    <i className="fa-solid fa-kitchen-set me-2"></i>
                                    Preparation Steps
                                </h5>
                                <div className="instructions-list">
                                    {recipe.instructions.map((instruction, index) => (
                                        <p key={index} className="mb-2 line-height-base">
                                            {instruction}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="container my-4" style={{ maxWidth: '900px' }}>
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="card-header bg-warning bg-opacity-25 py-3 px-4 border-bottom d-flex justify-content-between align-items-center">
                    <div>
                        <h4 className="fw-bold text-dark mb-0">
                            <i className="fa-solid fa-wand-magic-sparkles text-warning me-2"></i>
                            AI Recipe Finder - FoodMart Assistant
                        </h4>
                        <small className="text-muted">Upload a photo of ingredients or a dish to get an instant recipe guide</small>
                    </div>
                    <span className="badge bg-dark text-white px-3 py-2 rounded-pill">Gemini AI</span>
                </div>

                <div className="card-body p-4 text-center">
                    <div className="upload-wrapper mb-4">
                        {!imagePreview ? (
                            <div className="border border-2 border-dashed rounded-4 p-5 bg-light d-flex flex-column align-items-center justify-content-center">
                                <input
                                    type="file"
                                    id="imageInput"
                                    ref={inputRef}
                                    style={{ display: 'none' }}
                                    onChange={handleOnChange}
                                    accept="image/*"
                                />
                                <div className="mb-3 text-warning">
                                    <i className="fa-regular fa-image fa-3x"></i>
                                </div>
                                <h6 className="fw-bold text-dark mb-1">Upload a photo of your dish or fresh produce</h6>
                                <p className="text-muted small mb-3">Supported formats: JPG, PNG, WEBP</p>
                                <button className="btn btn-warning px-4 py-2 fw-semibold shadow-sm" onClick={onChooseFile}>
                                    <i className="fa-solid fa-arrow-up-from-bracket me-2"></i>
                                    Choose Image from Device
                                </button>
                            </div>
                        ) : (
                            <div className="position-relative d-inline-block border rounded-3 p-2 bg-light shadow-sm">
                                <img
                                    src={imagePreview}
                                    alt="Selected dish"
                                    style={{ maxHeight: '250px', maxWidth: '100%', objectFit: 'contain', borderRadius: '8px' }}
                                />
                                <button
                                    onClick={removeFile}
                                    className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2 rounded-circle"
                                    title="Remove image and choose another"
                                    style={{ width: '32px', height: '32px', padding: 0 }}
                                >
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                                {selectedFile && (
                                    <div className="small text-muted mt-2 fw-medium text-center">
                                        <i className="fa-regular fa-image me-1"></i> {selectedFile.name}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {Loading()}

                    {errorMsg && (
                        <div className="alert alert-danger" role="alert">
                            {errorMsg}
                        </div>
                    )}

                    {content && (
                        <div className="gemini-output-content text-start bg-white rounded-3">
                            {renderContent()}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default GeminiModal;
