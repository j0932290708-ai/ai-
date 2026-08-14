// ======================================================
// 🤖 AI 全科智慧學習助手 - api.js
// ======================================================

// 防止 HTML 注入
function escapeHTML(text) {
    return String(text ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// ======================================================
// 全域變數
// ======================================================

let currentSubject = "自動判斷";
let currentMethod = "自動選擇";


// ======================================================
// 科目名稱
// ======================================================

const subjectMap = {

    math: "數學",

    mathematics: "數學",

    basicElectricity: "基本電學",

    "basic-electricity": "基本電學",

    electronics: "電子學",

    digital: "數位邏輯",

    "digital-logic": "數位邏輯",

    programming: "程式設計",

    programmingDesign: "程式設計",

    microprocessor: "微處理機",

    micro: "微處理機",

    chinese: "國文",

    english: "英文",

    circuit: "基本電學",

    physics: "物理",

    chemistry: "化學"

};


// ======================================================
// 解法名稱
// ======================================================

const methodMap = {

    node: "節點電壓法",

    mesh: "迴路電流法",

    kcl: "KCL",

    kvl: "KVL",

    thevenin: "戴維寧等效法",

    norton: "諾頓等效法",

    "series-parallel": "串並聯法",

    auto: "AI 自動選擇最適合的解法"

};


// ======================================================
// 選擇科目 / 解法
// ======================================================

function chooseSubject(subjectId) {

    console.log("選擇：", subjectId);


    // ------------------------------
    // 如果是解法
    // ------------------------------

    if (methodMap[subjectId]) {

        currentMethod = methodMap[subjectId];

        console.log(
            "目前解法：",
            currentMethod
        );

        return;
    }


    // ------------------------------
    // 如果是科目
    // ------------------------------

    if (subjectMap[subjectId]) {

        currentSubject =
            subjectMap[subjectId];

    } else {

        currentSubject =
            subjectId;

    }


    console.log(
        "目前科目：",
        currentSubject
    );


    // ------------------------------
    // 原本網頁區塊切換
    // ------------------------------

    const targetBox =
        document.getElementById(subjectId);

    if (targetBox) {

        document
            .querySelectorAll(
                ".subject-box, [id$='Box']"
            )
            .forEach(el => {

                if (el.id !== "nav") {

                    el.style.display = "none";

                }

            });


        targetBox.style.display =
            "block";

    }

}


// 舊程式相容
function chooseSubject_1(subjectId) {

    chooseSubject(subjectId);

}


// ======================================================
// 🔍 找到題目輸入框
// ======================================================

function getQuestionInput() {

    return (
        document.getElementById("questionInput") ||

        document.querySelector(
            "textarea"
        ) ||

        document.querySelector(
            "input[type='text']"
        )
    );

}


// ======================================================
// 🧠 AI 解題
// ======================================================

 // =====================================================
// AI 全科智慧學習助手 - 電路解題核心
// =====================================================

// 防止 HTML 注入
function escapeHTML(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// =====================================================
// 目前選擇的電路解法
// =====================================================

let currentMethod = "自動選擇";


// =====================================================
// 解法名稱
// =====================================================

const circuitMethods = {

    auto: "自動選擇最佳解法",

    node: "節點電壓法",

    mesh: "迴路電流法",

    kcl: "KCL 基爾霍夫電流定律",

    kvl: "KVL 基爾霍夫電壓定律",

    thevenin: "戴維寧等效",

    norton: "諾頓等效",

    "series-parallel": "串並聯化簡"

};


// =====================================================
// 科目 / 解法按鈕
// =====================================================

function chooseSubject(subjectId) {

    console.log("目前選擇：", subjectId);

    if (circuitMethods[subjectId]) {

        currentMethod = circuitMethods[subjectId];

        console.log(
            "目前電路解法：",
            currentMethod
        );

    } else {

        currentMethod = subjectId;

    }


    // 嘗試切換原本頁面的區塊

    const targetBox =
        document.getElementById(subjectId);

    if (targetBox) {

        document
            .querySelectorAll(".subject-box")
            .forEach(el => {

                el.style.display = "none";

            });

        targetBox.style.display = "block";

    }


    // 更新畫面上的目前解法

    const methodText =
        document.getElementById("currentMethod");

    if (methodText) {

        methodText.textContent =
            currentMethod;

    }

}


// 相容舊程式

function chooseSubject_1(subjectId) {

    chooseSubject(subjectId);

}



// =====================================================
// ⭐ 核心：AI 電路解題
// =====================================================

async function solve() {

    console.log(
        "================================="
    );

    console.log(
        "開始 AI 電路解題"
    );

    console.log(
        "解法：",
        currentMethod
    );


    // -------------------------------------------------
    // 找題目輸入框
    // -------------------------------------------------

    const questionInput =
        document.getElementById("questionInput") ||
        document.querySelector("textarea");

    const resultDiv =
        document.getElementById("result");


    const question =
        questionInput
            ? questionInput.value.trim()
            : "";


    // -------------------------------------------------
    // 沒有題目
    // -------------------------------------------------

    if (!question) {

        alert(
            "請先輸入電路題目！\n\n也可以直接把電路題目的文字貼上來。"
        );

        return;

    }


    // -------------------------------------------------
    // 顯示 AI 思考中
    // -------------------------------------------------

    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:25px;
                text-align:left;
                background:#f8fafc;
                border-radius:15px;
            ">

                <h2>
                    🤖 AI 電路解題中
                </h2>

                <p>
                    📐 指定解法：
                    <b>${escapeHTML(currentMethod)}</b>
                </p>

                <p>
                    🧠 AI 正在分析電路、公式與計算過程……
                </p>

            </div>

        `;

    }


    // =================================================
    // 呼叫後端 Gemini
    // =================================================

    try {

        const response =
            await fetch(
                "http://localhost:3000/api/solve",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        question: question,

                        subject: "基本電學 / 電路分析",

                        mode: currentMethod

                    })

                }

            );


        const data =
            await response.json();


        // -------------------------------------------------
        // 後端錯誤
        // -------------------------------------------------

        if (!response.ok || !data.success) {

            throw new Error(
                data.error ||
                `伺服器錯誤：${response.status}`
            );

        }


        // =================================================
        // 顯示答案
        // =================================================

        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    text-align:left;
                    line-height:1.8;
                ">

                    <h2 style="
                        color:#4A46D5;
                        margin-bottom:15px;
                    ">
                        ⚡ 電路解題結果
                    </h2>


                    <div style="
                        background:#eef2ff;
                        padding:15px;
                        border-radius:12px;
                        margin-bottom:15px;
                    ">

                        <b>📐 使用解法：</b>

                        ${escapeHTML(currentMethod)}

                    </div>


                    <div style="
                        background:white;
                        padding:20px;
                        border-radius:12px;
                        border:1px solid #e5e7eb;
                        white-space:pre-wrap;
                    ">

                        ${escapeHTML(data.answer)}

                    </div>


                    <div style="
                        margin-top:20px;
                        padding:15px;
                        background:#ecfdf5;
                        border-left:5px solid #10b981;
                        border-radius:8px;
                    ">

                        💡 <b>學習提示</b>

                        <br>

                        如果你還是不懂，可以按
                        「提示」，
                        讓 AI 先告訴你第一步該做什麼。

                    </div>

                </div>

            `;

        }


    } catch (error) {

        console.error(
            "❌ AI 電路解題錯誤：",
            error
        );


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    background:#fef2f2;
                    border-left:5px solid #ef4444;
                    border-radius:10px;
                    text-align:left;
                ">

                    <h2>
                        ❌ AI 解題失敗
                    </h2>

                    <p>
                        ${escapeHTML(error.message)}
                    </p>

                    <hr>

                    <p>
                        請確認：
                    </p>

                    <ol>

                        <li>
                            backend 是否正在執行
                        </li>

                        <li>
                            是否看到
                            http://localhost:3000
                        </li>

                        <li>
                            GEMINI_API_KEY 是否正確
                        </li>

                    </ol>

                </div>

            `;

        }

    }

}



// =====================================================
// ⭐ 電路提示功能
// =====================================================

async function giveHint() {

    const questionInput =
        document.getElementById("questionInput") ||
        document.querySelector("textarea");

    const resultDiv =
        document.getElementById("result");


    const question =
        questionInput
            ? questionInput.value.trim()
            : "";


    if (!question) {

        alert("請先輸入題目！");

        return;

    }


    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:20px;
                background:#eff6ff;
                border-radius:12px;
            ">

                💡 AI 正在分析這題第一步應該怎麼做……

            </div>

        `;

    }


    try {

        const response =
            await fetch(
                "http://localhost:3000/api/solve",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        question:

                            `

                            學生目前完全不會這題。

                            請不要直接給完整答案。

                            請只給我「提示」。

                            請告訴我：

                            1. 這題考什麼
                            2. 第一個應該找什麼
                            3. 應該使用什麼公式
                            4. 下一步應該怎麼做

                            題目：

                            ${question}

                            `,

                        subject:
                            "基本電學",

                        mode:
                            "提示模式"

                    })

                }

            );


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.error ||
                "提示取得失敗"
            );

        }


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    text-align:left;
                    background:#eff6ff;
                    border-left:5px solid #3b82f6;
                    border-radius:10px;
                    white-space:pre-wrap;
                ">

                    <h2>
                        💡 解題提示
                    </h2>

                    ${escapeHTML(data.answer)}

                </div>

            `;

        }


    } catch (error) {

        console.error(error);

        alert(
            "取得提示失敗：" +
            error.message
        );

    }

}



// =====================================================
// ⭐ 英文單字
// =====================================================

async function dictionary() {

    const box =
        document.getElementById(
            "dictionaryBox"
        ) || document.body;


    const wordInput =
        document.getElementById("wordInput") ||
        box.querySelector(
            "input[type='text']"
        ) ||
        box.querySelector("input");


    const word =
        wordInput
            ? wordInput.value.trim()
            : "";


    const resultDiv =
        document.getElementById("result");


    if (!word) {

        alert("請輸入英文單字！");

        return;

    }


    try {

        const response =
            await fetch(
                "http://localhost:3000/api/dictionary",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        word: word

                    })

                }

            );


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.error ||
                "查詢失敗"
            );

        }


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    text-align:left;
                ">

                    <h2>
                        📖 ${escapeHTML(data.word)}
                    </h2>

                    <p>
                        💡 <b>詞性：</b>
                        ${escapeHTML(
                            data.partOfSpeech
                        )}
                    </p>

                    <p>
                        🇨🇳 <b>中文：</b>
                        ${escapeHTML(
                            data.translation
                        )}
                    </p>

                    <p>
                        📝 <b>例句：</b>
                        ${escapeHTML(
                            data.example
                        )}
                    </p>

                </div>

            `;

        }


    } catch (error) {

        console.error(error);

        alert(
            "字典查詢失敗：" +
            error.message
        );

    }

}


// ======================================================
// 📖 英文單字查詢
// ======================================================

async function dictionary() {

    const box =
        document.getElementById(
            "dictionaryBox"
        ) || document;


    const wordInput =
        box.querySelector(
            "#wordInput"
        ) ||
        box.querySelector(
            "input[type='text']"
        ) ||
        box.querySelector(
            "input"
        );


    const resultDiv =
        document.getElementById(
            "result"
        );


    const word =
        wordInput
            ? wordInput.value.trim()
            : "";


    if (!word) {

        alert(
            "請先輸入英文單字！"
        );

        return;

    }


    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:20px;
            ">

                <h2>
                    📖 AI 正在查詢
                </h2>

                <p>
                    正在分析
                    <b>${escapeHTML(word)}</b>
                    ...
                </p>

            </div>

        `;

    }


    try {

        const response =
            await fetch(
                "http://localhost:3000/api/dictionary",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        word

                    })

                }
            );


        if (!response.ok) {

            throw new Error(
                `伺服器錯誤：${response.status}`
            );

        }


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.error ||
                "單字查詢失敗"
            );

        }


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    text-align:left;
                ">

                    <h2 style="
                        color:#4A46D5;
                    ">
                        📖 ${escapeHTML(word)}
                    </h2>


                    <div style="
                        margin-top:15px;
                        padding:20px;
                        background:white;
                        border-radius:12px;
                        border:1px solid #e2e8f0;
                        white-space:pre-wrap;
                        line-height:1.9;
                    ">

                        ${escapeHTML(
                            data.answer
                        )}

                    </div>

                </div>

            `;

        }

    }

    catch (error) {

        console.error(
            "單字查詢錯誤：",
            error
        );


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    background:#fff1f2;
                    border-radius:10px;
                ">

                    ❌
                    ${escapeHTML(
                        error.message
                    )}

                </div>

            `;

        }

    }

}


// ======================================================
// 💡 我完全不會 → AI 給提示
// ======================================================

async function showHint() {

    const question =
        window.lastQuestion;


    const resultDiv =
        document.getElementById(
            "result"
        );


    if (!question) {

        alert(
            "請先解一道題目！"
        );

        return;

    }


    if (resultDiv) {

        resultDiv.innerHTML += `

            <div style="
                margin:20px 0;
                padding:15px;
                background:#fffbea;
                border-left:5px solid #f59e0b;
                border-radius:8px;
            ">

                💡 AI 正在準備提示...

            </div>

        `;

    }


    try {

        const response =
            await fetch(
                "http://localhost:3000/api/solve",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        question,

                        subject:
                            window.lastSubject ||
                            currentSubject,

                        mode:
                            "我完全不會，請只給提示，不要直接公布答案"

                    })

                }
            );


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.error ||
                "提示取得失敗"
            );

        }


        if (resultDiv) {

            resultDiv.innerHTML += `

                <div style="
                    margin-top:15px;
                    padding:20px;
                    background:#fffbeb;
                    border-left:5px solid #f59e0b;
                    border-radius:10px;
                    white-space:pre-wrap;
                    line-height:1.9;
                ">

                    <h3>
                        💡 AI 提示
                    </h3>

                    ${escapeHTML(
                        data.answer
                    )}

                </div>

            `;

        }

    }

    catch (error) {

        alert(
            error.message
        );

    }

}


// ======================================================
// 🔄 出類似題
// ======================================================

async function generateSimilarQuestion() {

    const question =
        window.lastQuestion;


    if (!question) {

        alert(
            "請先解一道題目！"
        );

        return;

    }


    const resultDiv =
        document.getElementById(
            "result"
        );


    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:20px;
            ">

                🔄 AI 正在幫你出類似題...

            </div>

        `;

    }


    try {

        const prompt = `

請根據下面這一題出一道「類似但不同數字」的練習題。

原題：

${question}

科目：

${window.lastSubject || currentSubject}

要求：

1. 難度差不多。
2. 題型相同。
3. 不要直接給答案。
4. 題目最後加上「請自己試試看」。
5. 使用繁體中文。

`;


        const response =
            await fetch(
                "http://localhost:3000/api/solve",
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        question: prompt,

                        subject:
                            window.lastSubject ||
                            currentSubject,

                        mode:
                            "出類似練習題"

                    })

                }
            );


        const data =
            await response.json();


        if (!data.success) {

            throw new Error(
                data.error ||
                "出題失敗"
            );

        }


        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                    text-align:left;
                ">

                    <h2>
                        📝 類似題目
                    </h2>

                    <div style="
                        padding:20px;
                        background:#f8fafc;
                        border-radius:12px;
                        white-space:pre-wrap;
                        line-height:1.9;
                    ">

                        ${escapeHTML(
                            data.answer
                        )}

                    </div>

                </div>

            `;

        }

    }

    catch (error) {

        alert(
            error.message
        );

    }

}


// ======================================================
// ⭐ 收藏題目
// ======================================================

function saveQuestion() {

    if (!window.lastQuestion) {

        alert(
            "目前沒有可以收藏的題目。"
        );

        return;

    }


    const saved =
        JSON.parse(
            localStorage.getItem(
                "aiStudyQuestions"
            ) || "[]"
        );


    saved.push({

        question:
            window.lastQuestion,

        subject:
            window.lastSubject ||
            currentSubject,

        answer:
            window.lastAnswer ||
            "",

        date:
            new Date().toLocaleString()

    });


    localStorage.setItem(

        "aiStudyQuestions",

        JSON.stringify(saved)

    );


    alert(
        "⭐ 已經收藏！"
    );

}


// ======================================================
// 📚 取得收藏題目
// ======================================================

function getSavedQuestions() {

    return JSON.parse(

        localStorage.getItem(
            "aiStudyQuestions"
        ) || "[]"

    );

}


// ======================================================
// 📚 顯示收藏題目
// ======================================================

function showSavedQuestions() {

    const saved =
        getSavedQuestions();


    const resultDiv =
        document.getElementById(
            "result"
        );


    if (!saved.length) {

        if (resultDiv) {

            resultDiv.innerHTML = `

                <div style="
                    padding:20px;
                ">

                    📚 目前還沒有收藏題目。

                </div>

            `;

        }

        return;

    }


    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:20px;
                text-align:left;
            ">

                <h2>
                    📚 我的複習題庫
                </h2>

                ${saved.map(
                    (item, index) => `

                    <div style="
                        margin:12px 0;
                        padding:15px;
                        border:1px solid #e2e8f0;
                        border-radius:10px;
                        background:white;
                    ">

                        <b>
                            ${index + 1}.
                            ${escapeHTML(
                                item.subject
                            )}
                        </b>

                        <p>
                            ${escapeHTML(
                                item.question
                            )}
                        </p>

                        <button
                            onclick="openSavedQuestion(${index})"
                        >
                            📖 打開複習
                        </button>

                    </div>

                `
                ).join("")}

            </div>

        `;

    }

}


// ======================================================
// 📖 打開收藏題目
// ======================================================

function openSavedQuestion(index) {

    const saved =
        getSavedQuestions();


    const item =
        saved[index];


    if (!item) {

        return;

    }


    const questionInput =
        getQuestionInput();


    if (questionInput) {

        questionInput.value =
            item.question;

    }


    currentSubject =
        item.subject;


    window.lastQuestion =
        item.question;

    window.lastSubject =
        item.subject;

    window.lastAnswer =
        item.answer;


    const resultDiv =
        document.getElementById(
            "result"
        );


    if (resultDiv) {

        resultDiv.innerHTML = `

            <div style="
                padding:20px;
                text-align:left;
            ">

                <h2>
                    📖 複習題目
                </h2>

                <h3>
                    📚 ${escapeHTML(
                        item.subject
                    )}
                </h3>

                <div style="
                    padding:15px;
                    background:#f8fafc;
                    border-radius:10px;
                    margin-bottom:15px;
                ">

                    ${escapeHTML(
                        item.question
                    )}

                </div>

                <h3>
                    📝 解答
                </h3>

                <div style="
                    padding:20px;
                    background:white;
                    border:1px solid #e2e8f0;
                    border-radius:10px;
                    white-space:pre-wrap;
                    line-height:1.9;
                ">

                    ${escapeHTML(
                        item.answer
                    )}

                </div>

            </div>

        `;

    }

}


// ======================================================
// 🌟 暴露給 HTML
// ======================================================

window.chooseSubject =
    chooseSubject;

window.chooseSubject_1 =
    chooseSubject_1;

window.solve =
    solve;

window.dictionary =
    dictionary;

window.showHint =
    showHint;

window.generateSimilarQuestion =
    generateSimilarQuestion;

window.saveQuestion =
    saveQuestion;

window.showSavedQuestions =
    showSavedQuestions;

window.openSavedQuestion =
    openSavedQuestion;