// Helper - Shared Dashboard, Roadmap, Achievements, Quizzes & Lesson Logic

const XP_PER_LESSON = 50;

const LESSON_KEYS = [
    "firstLessonCompleted",
    "lesson2Completed",
    "lesson3Completed",
    "lesson4Completed",
    "lesson5Completed",
    "lesson6Completed",
    "lesson7Completed",
    "lesson8Completed",
    "lesson9Completed",
    "lesson10Completed",
    "lesson11Completed",
    "lesson12Completed",
    "lesson13Completed",
    "lesson14Completed",
    "lesson15Completed",
    "lesson16Completed",
    "lesson17Completed",
    "lesson18Completed",
    "lesson19Completed",
    "lesson20Completed"
];

const LESSON_QUIZZES = {
    "firstLessonCompleted": [
        {
            "q": "Who created the C language?",
            "options": [
                "A. Dennis Ritchie",
                "B. Guido van Rossum",
                "C. Mark Zuckerberg"
            ],
            "answer": 0,
            "explanation": "Dennis Ritchie created C in the early 1970s."
        },
        {
            "q": "What extension does a C file use?",
            "options": [
                "A. .html",
                "B. .c",
                "C. .txt"
            ],
            "answer": 1,
            "explanation": "All C source files end with .c."
        }
    ],
    "lesson2Completed": [
        {
            "q": "Where does every C program start running?",
            "options": [
                "A. printf()",
                "B. main()",
                "C. return 0"
            ],
            "answer": 1,
            "explanation": "Execution always begins inside main()."
        },
        {
            "q": "Which symbol ends most lines in C?",
            "options": [
                "A. Semicolon (;)",
                "B. Colon (:)",
                "C. Dot (.)"
            ],
            "answer": 0,
            "explanation": "C uses ; to finish a statement."
        }
    ],
    "lesson3Completed": [
        {
            "q": "Which type stores decimal numbers like 5.8?",
            "options": [
                "A. int",
                "B. float",
                "C. char"
            ],
            "answer": 1,
            "explanation": "float stores decimal (floating-point) numbers."
        },
        {
            "q": "Which symbol prints an int with printf()?",
            "options": [
                "A. %d",
                "B. %c",
                "C. %f"
            ],
            "answer": 0,
            "explanation": "%d prints integer (whole number) values."
        }
    ],
    "lesson4Completed": [
        {
            "q": "Which function reads input from the keyboard?",
            "options": [
                "A. printf()",
                "B. scanf()",
                "C. main()"
            ],
            "answer": 1,
            "explanation": "scanf() reads user input."
        },
        {
            "q": "What must you put before age in scanf(\"%d\", ...)?",
            "options": [
                "A. &age",
                "B. *age",
                "C. #age"
            ],
            "answer": 0,
            "explanation": "& gives scanf() the address of age."
        }
    ],
    "lesson5Completed": [
        {
            "q": "What does 10 % 3 equal in C?",
            "options": [
                "A. 3",
                "B. 1",
                "C. 0"
            ],
            "answer": 1,
            "explanation": "10 divided by 3 leaves remainder 1."
        },
        {
            "q": "Which operator checks if two values are equal?",
            "options": [
                "A. =",
                "B. ==",
                "C. !="
            ],
            "answer": 1,
            "explanation": "== compares values, while = assigns a value."
        }
    ],
    "lesson6Completed": [
        {
            "q": "When does the else block run?",
            "options": [
                "A. Always",
                "B. When if / else-if conditions are false",
                "C. Only for numbers"
            ],
            "answer": 1,
            "explanation": "else is the fallback when nothing above matched."
        },
        {
            "q": "How does C check an if / else-if chain?",
            "options": [
                "A. Top to bottom",
                "B. Bottom to top",
                "C. Randomly"
            ],
            "answer": 0,
            "explanation": "It stops at the first condition that is true."
        }
    ],
    "lesson7Completed": [
        {
            "q": "Why do we write break; inside switch cases?",
            "options": [
                "A. To stop falling into the next case",
                "B. To restart main()",
                "C. To print faster"
            ],
            "answer": 0,
            "explanation": "Without break;, execution continues into the following cases."
        },
        {
            "q": "What symbols make up the ternary operator?",
            "options": [
                "A. ? and :",
                "B. && and ||",
                "C. + and -"
            ],
            "answer": 0,
            "explanation": "condition ? truePart : falsePart."
        }
    ],
    "lesson8Completed": [
        {
            "q": "What does i++ mean?",
            "options": [
                "A. Add 1 to i",
                "B. Subtract 1 from i",
                "C. Double i"
            ],
            "answer": 0,
            "explanation": "i++ is shorthand for i = i + 1."
        },
        {
            "q": "How many times does for(int i = 1; i <= 5; i++) run?",
            "options": [
                "A. 4 times",
                "B. 5 times",
                "C. 6 times"
            ],
            "answer": 1,
            "explanation": "It runs for i = 1, 2, 3, 4, and 5."
        }
    ],
    "lesson9Completed": [
        {
            "q": "Which loop always runs at least once?",
            "options": [
                "A. for",
                "B. while",
                "C. do-while"
            ],
            "answer": 2,
            "explanation": "do-while checks its condition at the end."
        },
        {
            "q": "What happens if you forget i++ in a while loop?",
            "options": [
                "A. Infinite loop",
                "B. Faster code",
                "C. Runs once"
            ],
            "answer": 0,
            "explanation": "The condition never becomes false, so it loops forever."
        }
    ],
    "lesson10Completed": [
        {
            "q": "Which keyword skips only the current iteration?",
            "options": [
                "A. break",
                "B. continue",
                "C. stop"
            ],
            "answer": 1,
            "explanation": "continue jumps to the next round of the loop."
        },
        {
            "q": "Which keyword exits the loop completely?",
            "options": [
                "A. break",
                "B. continue",
                "C. else"
            ],
            "answer": 0,
            "explanation": "break ends the loop immediately."
        }
    ],
    "lesson11Completed": [
        {
            "q": "In a star pattern, what does the outer loop control?",
            "options": [
                "A. Number of rows",
                "B. Font size",
                "C. Program speed"
            ],
            "answer": 0,
            "explanation": "Outer loop moves down row by row."
        },
        {
            "q": "Why do we write printf(\"\\n\"); after the inner loop?",
            "options": [
                "A. To move to the next row",
                "B. To delete stars",
                "C. To exit the loop"
            ],
            "answer": 0,
            "explanation": "Each row needs a newline when its stars finish printing."
        }
    ],
    "lesson12Completed": [
        {
            "q": "Which keyword sends a value back from a function?",
            "options": [
                "A. return",
                "B. break",
                "C. void"
            ],
            "answer": 0,
            "explanation": "return outputs a result to the caller."
        },
        {
            "q": "Which return type means \"returns nothing\"?",
            "options": [
                "A. int",
                "B. void",
                "C. float"
            ],
            "answer": 1,
            "explanation": "void functions perform an action without returning data."
        }
    ],
    "lesson13Completed": [
        {
            "q": "What stops a recursive function from running forever?",
            "options": [
                "A. Base case",
                "B. printf()",
                "C. comment"
            ],
            "answer": 0,
            "explanation": "The base case acts like a stop condition."
        },
        {
            "q": "What does fact(4) return?",
            "options": [
                "A. 10",
                "B. 24",
                "C. 16"
            ],
            "answer": 1,
            "explanation": "4 × 3 × 2 × 1 = 24."
        }
    ],
    "lesson14Completed": [
        {
            "q": "What does a pointer store?",
            "options": [
                "A. A memory address",
                "B. A sentence",
                "C. A loop"
            ],
            "answer": 0,
            "explanation": "Pointers hold the address of another variable."
        },
        {
            "q": "Which symbol gets the value stored at a pointer?",
            "options": [
                "A. *",
                "B. %",
                "C. #"
            ],
            "answer": 0,
            "explanation": "* dereferences the pointer to read/change the value."
        }
    ],
    "lesson15Completed": [
        {
            "q": "What is the index of the FIRST element in a C array?",
            "options": [
                "A. 0",
                "B. 1",
                "C. -1"
            ],
            "answer": 0,
            "explanation": "Arrays in C are zero-indexed."
        },
        {
            "q": "For int a[4], what is the LAST valid index?",
            "options": [
                "A. 3",
                "B. 4",
                "C. 5"
            ],
            "answer": 0,
            "explanation": "Valid indices are 0, 1, 2, and 3."
        }
    ],
    "lesson16Completed": [
        {
            "q": "In m[2][3], how many total elements are there?",
            "options": [
                "A. 5",
                "B. 6",
                "C. 9"
            ],
            "answer": 1,
            "explanation": "2 rows × 3 columns = 6 elements."
        },
        {
            "q": "Which element is at m[0][1] in {{1,2},{3,4}}?",
            "options": [
                "A. 1",
                "B. 2",
                "C. 3"
            ],
            "answer": 1,
            "explanation": "Row 0, column 1 holds 2."
        }
    ],
    "lesson17Completed": [
        {
            "q": "Which invisible character marks the end of a C string?",
            "options": [
                "A. \\n",
                "B. \\0",
                "C. \\t"
            ],
            "answer": 1,
            "explanation": "The null character \\0 ends every C string."
        },
        {
            "q": "What does strcmp(\"hi\", \"hi\") return?",
            "options": [
                "A. 0",
                "B. 1",
                "C. -1"
            ],
            "answer": 0,
            "explanation": "strcmp returns 0 when both strings match exactly."
        }
    ],
    "lesson18Completed": [
        {
            "q": "Which operator accesses fields of a struct variable?",
            "options": [
                "A. . (dot)",
                "B. %",
                "C. #"
            ],
            "answer": 0,
            "explanation": "Use s1.roll to read the roll field."
        },
        {
            "q": "Why do we use struct instead of an array?",
            "options": [
                "A. To mix different data types together",
                "B. To remove main()",
                "C. To skip compilation"
            ],
            "answer": 0,
            "explanation": "Structs bundle int, float, char[] etc. into one record."
        }
    ],
    "lesson19Completed": [
        {
            "q": "Which mode adds text to the end without deleting old data?",
            "options": [
                "A. \"w\"",
                "B. \"a\"",
                "C. \"r\""
            ],
            "answer": 1,
            "explanation": "\"a\" opens a file in append mode."
        },
        {
            "q": "Which function closes a file properly?",
            "options": [
                "A. fclose()",
                "B. fstop()",
                "C. fend()"
            ],
            "answer": 0,
            "explanation": "Always call fclose() to save changes and free the handle."
        }
    ],
    "lesson20Completed": [
        {
            "q": "Which function frees dynamically allocated memory?",
            "options": [
                "A. free()",
                "B. delete()",
                "C. clear()"
            ],
            "answer": 0,
            "explanation": "Always free() memory allocated with malloc/calloc."
        },
        {
            "q": "Which header provides malloc() and free()?",
            "options": [
                "A. <stdio.h>",
                "B. <stdlib.h>",
                "C. <string.h>"
            ],
            "answer": 1,
            "explanation": "Dynamic memory functions live in <stdlib.h>."
        }
    ]
};

function getCompletedCount() {
    return LESSON_KEYS.filter(key => localStorage.getItem(key) === "true").length;
}

function getLocalDateString(date) {
    return date.toLocaleDateString("en-CA");
}

function getNormalizedLastDate() {
    const rawLastDate = localStorage.getItem("lastCompletedDate");
    if (!rawLastDate) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(rawLastDate)) return rawLastDate;
    const parsedLast = new Date(rawLastDate);
    return isNaN(parsedLast) ? null : getLocalDateString(parsedLast);
}

function updateStreak() {
    const today = new Date();
    const todayDate = getLocalDateString(today);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayDate = getLocalDateString(yesterday);

    const lastDate = getNormalizedLastDate();
    let streak = Number(localStorage.getItem("currentStreak")) || 0;

    if (lastDate !== todayDate) {
        streak = lastDate === yesterdayDate ? streak + 1 : 1;
        localStorage.setItem("currentStreak", streak);
        localStorage.setItem("lastCompletedDate", todayDate);
    }
}

function updateRoadmapBadges() {
    const cards = document.querySelectorAll(".roadmap-card[href]");
    if (!cards.length) return;

    cards.forEach(card => {
        const href = card.getAttribute("href") || "";
        const match = href.match(/^lesson(\d+)\.html$/);
        if (!match) return;

        const index = Number(match[1]) - 1;
        const key = LESSON_KEYS[index];
        const isDone = key && localStorage.getItem(key) === "true";

        card.classList.toggle("completed", Boolean(isDone));

        const existingBadge = card.querySelector(".completed-badge");
        if (isDone && !existingBadge) {
            const badge = document.createElement("span");
            badge.className = "completed-badge";
            badge.textContent = "✓ Completed";
            card.appendChild(badge);
        } else if (!isDone && existingBadge) {
            existingBadge.remove();
        }
    });
}

function updateAchievementCard(id, unlocked, text) {
    const card = document.getElementById(id);
    const status = document.getElementById(id + "-status");
    const desc = document.getElementById(id + "-text");
    if (!card || !status || !desc) return;

    card.classList.toggle("unlocked", unlocked);
    status.textContent = unlocked ? "✓ Unlocked" : "Locked";
    desc.textContent = text;
}

function updateAchievements(completedLessons, currentStreak, totalXP) {
    updateAchievementCard(
        "ach-first-step",
        completedLessons >= 1,
        completedLessons >= 1
            ? "Awesome! You started your C journey."
            : "Complete 1 lesson to unlock (0/1)."
    );

    updateAchievementCard(
        "ach-streak-3",
        currentStreak >= 3,
        currentStreak >= 3
            ? "Unstoppable! You hit a " + currentStreak + "-day streak."
            : "Learn 3 days in a row (" + Math.min(currentStreak, 3) + "/3)."
    );

    updateAchievementCard(
        "ach-xp-250",
        totalXP >= 250,
        totalXP >= 250
            ? "Great work! You collected " + totalXP + " XP."
            : "Earn 250 XP total (" + Math.min(totalXP, 250) + "/250)."
    );

    updateAchievementCard(
        "ach-graduate",
        completedLessons >= LESSON_KEYS.length,
        completedLessons >= LESSON_KEYS.length
            ? "Congratulations! You finished all 20 levels!"
            : "Complete all 20 lessons (" + completedLessons + "/" + LESSON_KEYS.length + ")."
    );
}

function updateContinueButton(completedLessons) {
    const btn = document.getElementById("continue-button");
    const goalText = document.getElementById("daily-goal-text");
    if (!btn) return;

    const nextIndex = LESSON_KEYS.findIndex(key => localStorage.getItem(key) !== "true");
    const todayDate = getLocalDateString(new Date());
    const completedToday = getNormalizedLastDate() === todayDate;

    if (nextIndex === -1) {
        btn.href = "lesson1.html";
        btn.textContent = "All Levels Completed! Review →";
    } else {
        const levelNum = String(nextIndex + 1).padStart(2, "0");
        btn.href = "lesson" + (nextIndex + 1) + ".html";
        btn.textContent = (completedLessons === 0 ? "Start" : "Continue") + " Level " + levelNum + " →";
    }

    if (goalText) {
        if (nextIndex === -1) {
            goalText.textContent = "You completed the entire C Programming roadmap! 🎉";
        } else if (completedToday) {
            goalText.textContent = "Today's goal is complete! Keep the momentum going. 🎉";
        } else {
            goalText.textContent = "Complete one C Programming lesson today.";
        }
    }
}

function updateDashboard() {
    const streakEl = document.getElementById("streak-count");
    if (!streakEl) return;

    const totalXP = Number(localStorage.getItem("totalXP")) || 0;
    const completedLessons = getCompletedCount();
    const progress = Math.min(
        Math.round((completedLessons / LESSON_KEYS.length) * 100),
        100
    );
    const currentStreak = Number(localStorage.getItem("currentStreak")) || 0;

    localStorage.setItem("completedLessons", completedLessons);
    localStorage.setItem("courseProgress", progress);

    streakEl.textContent =
        currentStreak === 1 ? "1 Day" : currentStreak + " Days";
    document.getElementById("xp-count").textContent =
        totalXP + " XP";
    document.getElementById("lessons-count").textContent =
        completedLessons === 1 ? "1 Lesson" : completedLessons + " Lessons";
    document.getElementById("progress-fill").style.width =
        progress + "%";
    document.getElementById("progress-text").textContent =
        progress + "% Completed";

    updateContinueButton(completedLessons);
    updateRoadmapBadges();
    updateAchievements(completedLessons, currentStreak, totalXP);

    const qsStreak = document.getElementById("qs-streak");
    const qsXp = document.getElementById("qs-xp");
    const qsLessons = document.getElementById("qs-lessons");
    if (qsStreak) qsStreak.textContent = "🔥 " + currentStreak + "d";
    if (qsXp) qsXp.textContent = "⭐ " + totalXP;
    if (qsLessons) qsLessons.textContent = "📚 " + completedLessons + "/" + LESSON_KEYS.length;

    const heroBtn = document.getElementById("hero-start-btn");
    const continueBtn = document.getElementById("continue-button");
    if (heroBtn && continueBtn) {
        heroBtn.href = continueBtn.href;
        heroBtn.textContent = continueBtn.textContent;
    }
}

function resetProgress() {
    if (!confirm("Reset all your XP, streak, and completed lessons?")) {
        return;
    }

    LESSON_KEYS.forEach(key => localStorage.removeItem(key));
    localStorage.removeItem("totalXP");
    localStorage.removeItem("completedLessons");
    localStorage.removeItem("courseProgress");
    localStorage.removeItem("currentStreak");
    localStorage.removeItem("lastCompletedDate");

    updateDashboard();
}

function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
}

function addCopyCodeButtons() {
    const blocks = document.querySelectorAll(".lesson-card pre");
    if (!blocks.length) return;

    blocks.forEach(pre => {
        if (
            (pre.parentElement && pre.parentElement.classList.contains("code-block")) ||
            (pre.parentElement && pre.parentElement.classList.contains("output-box"))
        ) {
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "code-block";
        pre.parentNode.insertBefore(wrapper, pre);
        wrapper.appendChild(pre);

        const button = document.createElement("button");
        button.type = "button";
        button.className = "copy-code-btn";
        button.textContent = "Copy";

        button.addEventListener("click", () => {
            const codeEl = pre.querySelector("code") || pre;
            copyTextWithFallback(codeEl.textContent).then(() => {
                button.textContent = "Copied! ✓";
                button.classList.add("copied");
                setTimeout(() => {
                    button.textContent = "Copy";
                    button.classList.remove("copied");
                }, 1800);
            });
        });

        wrapper.appendChild(button);
    });
}

function renderQuiz() {
    const container = document.getElementById("quiz-container");
    const lessonKey = document.body.dataset.lessonKey;
    if (!container || !lessonKey || container.dataset.rendered) return;

    const questions = LESSON_QUIZZES[lessonKey];
    if (!questions || !questions.length) return;

    container.dataset.rendered = "true";
    container.textContent = "";

    const header = document.createElement("div");
    header.className = "quiz-header";

    const heading = document.createElement("h3");
    heading.textContent = "Quick Knowledge Check 🧠";

    const scoreBadge = document.createElement("span");
    scoreBadge.className = "quiz-score";
    scoreBadge.id = "quiz-score";
    scoreBadge.textContent = "0 / " + questions.length + " Solved";

    header.appendChild(heading);
    header.appendChild(scoreBadge);
    container.appendChild(header);

    const solvedSet = new Set();

    const summary = document.createElement("p");
    summary.className = "quiz-summary";
    summary.style.display = "none";
    summary.setAttribute("aria-live", "polite");

    questions.forEach((item, qIndex) => {
        const block = document.createElement("div");
        block.className = "quiz-question";

        const prompt = document.createElement("p");
        prompt.textContent = (qIndex + 1) + ". " + item.q;
        block.appendChild(prompt);

        const feedback = document.createElement("p");
        feedback.className = "quiz-feedback";
        feedback.setAttribute("aria-live", "polite");

        const buttons = [];

        item.options.forEach((label, oIndex) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = label;
            btn.addEventListener("click", () => {
                if (solvedSet.has(qIndex)) return;

                if (oIndex === item.answer) {
                    solvedSet.add(qIndex);
                    btn.classList.remove("wrong");
                    btn.classList.add("correct");
                    buttons.forEach(b => { b.disabled = true; });
                    feedback.textContent = "Correct! " + item.explanation + " 🎉";
                    feedback.style.color = "#4ade80";

                    scoreBadge.textContent = solvedSet.size + " / " + questions.length + " Solved";
                    if (solvedSet.size === questions.length) {
                        scoreBadge.classList.add("complete");
                        summary.textContent = "🎉 All " + questions.length + " questions solved! Great job — mark this level complete below.";
                        summary.style.display = "block";
                    }
                } else {
                    btn.classList.add("wrong");
                    feedback.textContent = "Not quite. Try again! 💪";
                    feedback.style.color = "#f87171";
                }
            });

            buttons.push(btn);
            block.appendChild(btn);
        });

        block.appendChild(feedback);
        container.appendChild(block);
    });

    container.appendChild(summary);
}

function markButtonCompleted() {
    const button = document.getElementById("complete-button");
    const message = document.getElementById("completion-message");
    if (!button || !message) return;

    button.textContent = "Lesson Completed ✓";
    button.disabled = true;
    message.textContent = "This lesson is already complete. Great work! 🎉";
}

function completeLesson() {
    const key = document.body.dataset.lessonKey;
    const message = document.getElementById("completion-message");
    const button = document.getElementById("complete-button");
    if (!key || !message || !button) return;

    if (localStorage.getItem(key) === "true") {
        message.textContent = "You have already completed this lesson! 🎉";
        return;
    }

    const xp = (Number(localStorage.getItem("totalXP")) || 0) + XP_PER_LESSON;
    localStorage.setItem("totalXP", xp);
    localStorage.setItem(key, "true");

    updateStreak();

    const count = getCompletedCount();
    localStorage.setItem("completedLessons", count);
    localStorage.setItem("courseProgress", Math.round((count / LESSON_KEYS.length) * 100));

    message.textContent = "Amazing! You earned " + XP_PER_LESSON + " XP. Your progress has been saved! 🎉";
    message.style.color = "#4ade80";
    button.textContent = "Lesson Completed ✓";
    button.disabled = true;
}

function initPage() {
    updateDashboard();
    addCopyCodeButtons();
    renderQuiz();
    initPWA();
    initAppTabs();
    initLessonQuickNav();

    const resetBtn = document.getElementById("reset-progress-button");
    if (resetBtn && !resetBtn.dataset.bound) {
        resetBtn.dataset.bound = "true";
        resetBtn.addEventListener("click", resetProgress);
    }

    const lessonKey = document.body.dataset.lessonKey;
    if (lessonKey && localStorage.getItem(lessonKey) === "true") {
        markButtonCompleted();
    }
}

window.addEventListener("DOMContentLoaded", initPage);
window.addEventListener("pageshow", initPage);
window.addEventListener("storage", updateDashboard);


/* =================================
   PWA - INSTALL APP & OFFLINE MODE
================================= */

let deferredInstallPrompt = null;

function isAppInstalled() {
    return (
        (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
        window.navigator.standalone === true
    );
}

function initPWA() {
    const installBtn = document.getElementById("install-app-btn");
    const modal = document.getElementById("install-modal");
    const closeBtn = document.getElementById("install-modal-close");

    if (installBtn && !installBtn.dataset.bound) {
        installBtn.dataset.bound = "true";

        if (isAppInstalled()) {
            installBtn.style.display = "none";
        }

        installBtn.addEventListener("click", () => {
            if (deferredInstallPrompt) {
                deferredInstallPrompt.prompt();
                deferredInstallPrompt.userChoice.then(choice => {
                    if (choice && choice.outcome === "accepted") {
                        installBtn.style.display = "none";
                    }
                    deferredInstallPrompt = null;
                });
            } else if (modal) {
                modal.hidden = false;
            }
        });
    }

    if (closeBtn && modal && !closeBtn.dataset.bound) {
        closeBtn.dataset.bound = "true";
        closeBtn.addEventListener("click", () => { modal.hidden = true; });
        modal.addEventListener("click", e => {
            if (e.target === modal) modal.hidden = true;
        });
    }

    window.addEventListener("beforeinstallprompt", e => {
        e.preventDefault();
        deferredInstallPrompt = e;
        if (installBtn && !isAppInstalled()) {
            installBtn.style.display = "inline-flex";
        }
    });

    window.addEventListener("appinstalled", () => {
        deferredInstallPrompt = null;
        if (installBtn) installBtn.style.display = "none";
        if (modal) modal.hidden = true;
    });

    if (
        "serviceWorker" in navigator &&
        (window.location.protocol === "https:" ||
            window.location.hostname === "localhost" ||
            window.location.hostname === "127.0.0.1")
    ) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
}


/* =================================
   COMPACT APP TABS & QUICK NAV
================================= */

const LESSON_TITLES = [
    "Level 01: What is C?",
    "Level 02: First Program (Hello World)",
    "Level 03: Variables & Data Types",
    "Level 04: Input & Output (scanf)",
    "Level 05: Operators & Math",
    "Level 06: if, else if & else",
    "Level 07: switch & Ternary",
    "Level 08: for Loop",
    "Level 09: while & do-while",
    "Level 10: break & continue",
    "Level 11: Star Patterns",
    "Level 12: Functions",
    "Level 13: Recursion",
    "Level 14: Pointers Basics",
    "Level 15: Arrays (1D)",
    "Level 16: 2D Arrays (Matrices)",
    "Level 17: Strings",
    "Level 18: Structures (struct)",
    "Level 19: File Handling (FILE *)",
    "Level 20: Dynamic Memory & Mini Project"
];

const APP_TAB_SECTIONS = {
    home: ["#home"],
    roadmap: ["#roadmap"],
    dashboard: ["#dashboard", "#achievements"],
    resources: ["#resources", "#features", ".footer"]
};

const HASH_TO_TAB = {
    "#home": "home",
    "#roadmap": "roadmap",
    "#dashboard": "dashboard",
    "#achievements": "dashboard",
    "#resources": "resources",
    "#features": "resources"
};

let currentAppTab = "home";

function isMobileView() {
    return window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
}

function applyAppTab(tabName, shouldScrollTop) {
    if (!document.getElementById("bottom-nav")) return;
    currentAppTab = APP_TAB_SECTIONS[tabName] ? tabName : "home";

    const mobile = isMobileView();
    document.body.classList.toggle("app-tabs-active", mobile);

    const allSelectors = Object.values(APP_TAB_SECTIONS).flat();
    allSelectors.forEach(sel => {
        const el = document.querySelector(sel);
        if (!el) return;
        if (!mobile) {
            el.classList.remove("tab-hidden");
        } else {
            const visible = APP_TAB_SECTIONS[currentAppTab].includes(sel);
            el.classList.toggle("tab-hidden", !visible);
        }
    });

    document.querySelectorAll(".bottom-nav-item").forEach(link => {
        link.classList.toggle("active", link.dataset.tab === currentAppTab);
    });

    if (mobile && shouldScrollTop) {
        window.scrollTo({ top: 0, behavior: "instant" });
    }
}

function initAppTabs() {
    const bottomNav = document.getElementById("bottom-nav");
    if (!bottomNav || bottomNav.dataset.bound) return;
    bottomNav.dataset.bound = "true";

    const hasHashTab = Boolean(HASH_TO_TAB[window.location.hash]);
    const initialTab = HASH_TO_TAB[window.location.hash] || "home";
    applyAppTab(initialTab, hasHashTab);
    if (hasHashTab && isMobileView()) {
        setTimeout(() => window.scrollTo({ top: 0, behavior: "instant" }), 0);
    }

    // Intercept hash links on the page so mobile switches tabs cleanly
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        const target = HASH_TO_TAB[link.getAttribute("href")];
        if (!target) return;

        link.addEventListener("click", e => {
            if (isMobileView()) {
                e.preventDefault();
                applyAppTab(target, true);
                if (history.replaceState) {
                    history.replaceState(null, "", link.getAttribute("href"));
                }
            }
        });
    });

    window.addEventListener("hashchange", () => {
        const nextTab = HASH_TO_TAB[window.location.hash];
        if (nextTab) applyAppTab(nextTab, true);
    });

    window.addEventListener("resize", () => {
        applyAppTab(currentAppTab, false);
    });
}

function initLessonQuickNav() {
    const lessonKey = document.body.dataset.lessonKey;
    const navbar = document.querySelector(".navbar");
    if (!lessonKey || !navbar || document.getElementById("lesson-jump-select")) return;

    const currentIdx = LESSON_KEYS.indexOf(lessonKey);
    if (currentIdx === -1) return;

    const select = document.createElement("select");
    select.id = "lesson-jump-select";
    select.className = "lesson-jump-select";
    select.setAttribute("aria-label", "Jump to lesson");

    LESSON_TITLES.forEach((title, idx) => {
        const opt = document.createElement("option");
        opt.value = "lesson" + (idx + 1) + ".html";
        const done = localStorage.getItem(LESSON_KEYS[idx]) === "true";
        opt.textContent = (done ? "✓ " : "") + title;
        if (idx === currentIdx) opt.selected = true;
        select.appendChild(opt);
    });

    select.addEventListener("change", () => {
        window.location.href = select.value;
    });

    const section = document.querySelector(".first-lesson");
    if (section) {
        const wrap = document.createElement("div");
        wrap.className = "lesson-jump-wrap";
        wrap.appendChild(select);
        section.insertBefore(wrap, section.firstChild);
    }
}
