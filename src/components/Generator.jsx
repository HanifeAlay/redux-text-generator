import { useDispatch, useSelector } from "react-redux";
import { setFormat, setParagraphCount, generateText } from "../redux/textSlice";


function Generator() {
  // State’ler Reduxdan aalıyoruz
    const dispatch = useDispatch();

    const { paragraphCount, format, paragraphs, htmlContent, loading, error } = useSelector((state) => state.text);

    const handleGenerate = () => {
        dispatch(generateText());
    };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", padding: 20}}>
        <h1>Text Generator</h1>

        {/* kontroller */}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div>
                <label>Paragraphs:</label>
                <input
                    type="number"
                    min={1}
                    value={paragraphCount}
                    onChange={(e) =>
                        dispatch(setParagraphCount(Number(e.target.value)))
                    }
                    style={{ marginLeft: 8, width: 90 }}
                />
            </div>

            <div>
                <label>Format:</label>
                    <select
                        value={format}
                        onChange={(e) => dispatch(setFormat(e.target.value))}
                        style={{ marginLeft: 8 }}
                    >
                        <option value="text">text</option>
                        <option value="html">html</option>
                    </select>            
            </div>

            <button onClick = {handleGenerate} disabled = {loading}>
                {loading ? "Loading..." : "Generate"}
            </button>
        </div>

        {/* Hata */}
        {error && <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>}

        {/* Çıktı */}
        <div style={{ marginTop: 24 }}>
                    {!loading && !error && format === "text" && paragraphs.length === 0 && (
                        <p style={{ opacity: 0.7 }}>Henüz içerik yok. Generate'a bas.</p>
                    )}

                    {format === "text" && paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}

                    {format === "html" && htmlContent && (
                         <pre
                            style={{
                            padding: 12,
                            borderRadius: 8,
                            overflowX: "auto",
                            whiteSpace: "pre-wrap",
                            lineHeight: 1.6,
                            marginTop: 12
                            }}
                         >
                            <code>{htmlContent}</code>
                         </pre>
                    )}
        </div>
    </div>
  );
}

export default Generator;