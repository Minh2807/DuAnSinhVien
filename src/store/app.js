import { configureStore } from "@reduxjs/toolkit";
import chatReducer from "./ChatSlide/chatslide";

const store = configureStore({
    reducer: {
        chat: chatReducer
    },
});

export default store;
