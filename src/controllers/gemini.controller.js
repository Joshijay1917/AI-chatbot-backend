import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import generateResponse from "../services/geminiService.js"

const chat = asyncHandler(async (req, res) => {
    const { message } = req.body;

    if (!message) {
        throw new ApiError(400, "Message is required")
    }

    const replay = await generateResponse(message)

    res
    .status(200)
    .json(
        new ApiResponse(200, replay, "Get response successfully!!")
    )
})

export {
    chat
}