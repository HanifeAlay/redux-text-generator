import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const generateText = createAsyncThunk (
    "text/generateText",
    async (_, { getState, rejectWithValue }) => {
        try {
            const  { paragraphCount, format} = getState().text;

            const url =
            format === "html"
            ? `https://baconipsum.com/api/?type=meat-and-filler&paras=${paragraphCount}&format=html`
            : `https://baconipsum.com/api/?type=meat-and-filler&paras=${paragraphCount}`;

            const res = await fetch(url);
            if (!res.ok) {
                return rejectWithValue("API isteği başarısız oldu.");
            }
            if (format === "html") {
                const html = await res.text();
                return { format: "html", html};
            }else {
                const data = await res.json();
                return { format: "text", data};
            }
        } catch (err) {
            return rejectWithValue(err.message || "Bir hata oluştu.");
        }
    }
);

// başlangıc state
const initialState = {
    paragraphCount: 4,
    format : "text",

    paragraphs: [],
    htmlContent: "",

    loading: false,
    error: "",
};

// slice işlemleri
const textSlice = createSlice ({
    name: "text",
    initialState,
    reducers: {
        setParagraphCount: (state, action) => {
            state.paragraphCount = action.payload;
        },
        setFormat: (state, action) => {
            state.format = action.payload;
        },
    },

    // Async thunk onuç yakalama

    extraReducers: (builder) => {
        builder .addCase(generateText.pending, (state) => {
            state.loading = true;
            state.error = "";
        })
        .addCase(generateText.fulfilled, (state, action) => {
            state.loading = false;

            if (action.payload.format === "html") {
                state.htmlContent = action.payload.html;
                state.paragraphs = [];
            } else {
                state.paragraphs = action.payload.data;
                state.htmlContent = "";
            }
        })
        .addCase(generateText.rejected, (state, action) => {
            state.loading = false ;
            state.error = action.payload || "Bir hata oluştu.";
        });
    },
});


export const { setParagraphCount, setFormat } = textSlice.actions;
export default textSlice.reducer;