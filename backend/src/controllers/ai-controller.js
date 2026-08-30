const aiService = require("../services/ai-service");

exports.chat = async (req, res, next) => {
    try {
        const { message } = req.body;

        const response = await aiService.generativeResponse(
            message
        );

        res.status(200).json({
            success: true,
            reply: response
        });
    } catch (error) {
        next(error);
    }
};