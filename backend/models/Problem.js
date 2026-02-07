const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
    title:
     { 
        type: String, 
        required: true 
    },

    statement:
     {
        type: String, 
        required: true 
    },
    difficulty:
     { 
        type: String, 
        required: true 
    },
    inputFormat: 
    {
        type: String
    },
    outputFormat: 
    {
        type: String
    },
    constraints: [String],
    examples: [
        {
            input: String,
            output: String,
            explanation: String
        }
    ],
    
   starterCode: {
        java: { type: String, default: "public class Main {\n    public static void main(String[] args) {\n        \n    }\n}" },
        cpp: { type: String, default: "#include <iostream>\nusing namespace std;\nint main() {\n    return 0;\n}" },
        python: { type: String, default: "def solve():\n    pass" }
    }
});


module.exports = mongoose.model('Problem', problemSchema, 'Problem');
