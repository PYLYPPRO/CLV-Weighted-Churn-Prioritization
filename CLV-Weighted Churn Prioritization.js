<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>49. CLV-Weighted Churn Prioritization</title>
    <style>
        /* [Insert Unified Responsive CSS Here] */
        /* 1. Global Reset and Base Font Size for Accessibility/Readability */
        body {
            font-family: Arial, sans-serif;
            line-height: 1.5;
            background-color: #f4f7f9;
            color: #333;
            padding: 10px;
        }

        /* Base Font Size: Small for dense data, relative units for scaling */
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 15px;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            font-size: 0.9rem; /* Reduced base font size */
        }

        /* 2. Responsive Headings and Elements */
        h1 {
            color: #004d99;
            font-size: 1.5rem; /* Smaller H1 */
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 5px;
            margin-top: 0;
        }
        
        h2 {
            font-size: 1.2rem;
            color: #0066cc;
        }

        p.explanation {
            background-color: #f0f8ff;
            border-left: 4px solid #0066cc;
            padding: 10px;
            margin-bottom: 15px;
            font-size: 0.85rem;
        }

        /* 3. Form Elements (Inputs and Labels) for Mobile Usability */
        label {
            display: block;
            margin-top: 10px;
            margin-bottom: 5px;
            font-weight: bold;
            font-size: 0.9rem;
        }

        input[type="number"], select {
            width: 100%;
            padding: 8px;
            margin-bottom: 10px;
            box-sizing: border-box; /* Important for responsive layout */
            border: 1px solid #ccc;
            border-radius: 4px;
            font-size: 0.9rem;
        }

        button {
            display: block;
            width: 100%;
            padding: 10px;
            background-color: #4CAF50;
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            margin-top: 20px;
        }

        button:hover {
            background-color: #45a049;
        }

        /* 4. Result Area Styling (for emphasis) */
        #result_nps_logistic, #result_segment_model, #result_sentiment_ticket, 
        #result_behavioral_anomaly, #result_clv_priority, #result_intervention_map,
        #result_response_lag, #result_chat_log, #result_community_impact, #result_friction, #result_qos {
            margin-top: 20px;
            padding: 15px;
            border: 1px dashed #004d99;
            border-radius: 4px;
            background-color: #e6f7ff;
        }
        
        #result_nps_logistic p strong, #result_segment_model p strong, 
        #result_sentiment_ticket p strong, #result_behavioral_anomaly p strong, 
        #result_clv_priority p strong, #result_intervention_map p strong, 
        #result_response_lag p strong, #result_chat_log p strong, 
        #result_community_impact p strong, #result_friction p strong, #result_qos p strong {
            display: block; /* Ensures key stats take full width on mobile */
            margin-top: 5px;
        }
        
        /* 5. Mobile Optimization (Media Query) */
        @media (max-width: 600px) {
            .container {
                padding: 10px;
            }
            h1 {
                font-size: 1.3rem;
            }
            button {
                padding: 12px;
                font-size: 0.9rem;
            }
            input[type="number"], select {
                font-size: 0.85rem;
            }
        }
    </style>
</head>
<body>
<div class="container">
    <h1>49. CLV-Weighted Churn Prioritization</h1>
    <p class="explanation">
        <strong>Integration:</strong> Expected Loss PxCLV prioritizes interventions based on both churn risk (Prediction) and financial value (Consumer/Financial Analytics).
    </p>

    <label for="clv_49">1. Student Lifetime Value (CLV, $):</label>
    <input type="number" id="clv_49" value="80000" min="10000" step="10000">
    
    <label for="churn_prob_49">2. Predicted Churn Probability (P) (0.0 - 1.0):</label>
    <input type="number" id="churn_prob_49" value="0.30" min="0.0" max="1.0" step="0.05">

    <button onclick="calculateExpectedLoss()">Calculate Expected Loss & Priority</button>
    <div id="result_clv_priority"></div>
</div>

<script>
function calculateExpectedLoss() {
    const clv = parseFloat(document.getElementById('clv_49').value);
    const prob = parseFloat(document.getElementById('churn_prob_49').value);
    
    const expectedLoss = prob * clv;

    const resultDiv = document.getElementById('result_clv_priority');
    
    let message = `<h2>CLV-WEIGHTED PRIORITY REPORT</h2>`;
    message += `<p><strong>Student CLV: $${clv.toLocaleString()}</strong></p>`;
    message += `<p><strong>Churn Probability (P): ${(prob * 100).toFixed(1)}%</strong></p>`;
    message += `<p><strong>Expected Monetary Loss: <span style="font-size: 1.5em; color: ${expectedLoss >= 20000 ? 'red' : 'green'};">$${expectedLoss.toLocaleString('en-US', { maximumFractionDigits: 0 })}</span></strong></p>`;

    if (expectedLoss >= 20000) {
        message += `<p><strong>PRIORITY: TIER 1 - HIGH RETURN.</strong> High **CLV** makes potential loss significant. **Action:** Justifies an expensive, high-touch intervention.</p>`;
    } else {
        message += `<p><strong>PRIORITY: TIER 3 - LOW RETURN.</strong> Expected loss is low. **Action:** Use automated, low-cost nudges.</p>`;
    }

    resultDiv.innerHTML = message;
}
</script>
</body>
</html>