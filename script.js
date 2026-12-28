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
    "lesson13Completed"
];

const LESSON_QUIZZES = {
    firstLessonCompleted: [
        {
            q: "Who developed the C programming language?",
            options: ["A. James Gosling", "B. Dennis Ritchie", "C. Guido van Rossum"],
            answer: 1,
            explanation: "Dennis Ritchie developed C in the early 1970s."
        },
        {
            q: "What file extension is used for C source code files?",
            options: ["A. .c", "B. .py", "C. .html"],
            answer: 0,
            explanation: "C source files end with the .c extension."
        },
        {
            q: "Which of these is a common real-world use of C?",
            options: ["A. Styling web pages", "B. Operating systems & embedded devices", "C. Editing photos"],
            answer: 1,
            explanation: "C is widely used for operating systems, embedded systems, and fast tools."
        }
    ],
    lesson2Completed: [
        {
            q: "What is the main job of a compiler?",
            options: ["A. Design websites", "B. Translate code into machine code", "C. Create images"],
            answer: 1,
            explanation: "A compiler translates C code into machine code that the computer can run."
        },
        {
            q: "Which function is the starting point of every C program?",
            options: ["A. start()", "B. printf()", "C. main()"],
            answer: 2,
            explanation: "Execution always begins inside the main() function."
        },
        {
            q: "Why do we write #include <stdio.h> at the top of a program?",
            options: ["A. To use input and output functions like printf()", "B. To add colors to text", "C. To close the compiler"],
            answer: 0,
            explanation: "stdio.h gives us access to standard input and output functions."
        }
    ],
    lesson3Completed: [
        {
            q: "Which data type is commonly used to store a whole number?",
            options: ["A. float", "B. int", "C. char"],
            answer: 1,
            explanation: "int is commonly used for whole numbers."
        },
        {
            q: "Which format specifier is used with printf() to display a float?",
            options: ["A. %d", "B. %f", "C. %c"],
            answer: 1,
            explanation: "%f is used to print floating-point (decimal) numbers."
        },
        {
            q: "Which value should be stored in a char variable?",
            options: ["A. 'A'", "B. 25", "C. 5.8"],
            answer: 0,
            explanation: "char stores a single character placed inside single quotes."
        }
    ],
    lesson4Completed: [
        {
            q: "Which function is commonly used to read input from the user?",
            options: ["A. printf()", "B. scanf()", "C. main()"],
            answer: 1,
            explanation: "scanf() reads formatted input entered by the user."
        },
        {
            q: "What does the % (modulus) operator return in C?",
            options: ["A. The quotient", "B. The remainder after division", "C. The square root"],
            answer: 1,
            explanation: "For example, 10 % 3 evaluates to 1 because the remainder is 1."
        },
        {
            q: "Which symbol is placed before a normal variable name in scanf()?",
            options: ["A. &", "B. $", "C. #"],
            answer: 0,
            explanation: "& passes the variable's memory address so scanf() can store the input."
        }
    ],
    lesson5Completed: [
        {
            q: "Which keyword runs when the if condition is false and no else-if condition matched?",
            options: ["A. repeat", "B. else", "C. case"],
            answer: 1,
            explanation: "else provides the alternative block when preceding conditions are false."
        },
        {
            q: "Which operator checks whether two values are equal?",
            options: ["A. =", "B. ==", "C. !="],
            answer: 1,
            explanation: "== compares two values for equality, while = assigns a value."
        },
        {
            q: "Which statement is helpful for checking one variable against many fixed values?",
            options: ["A. switch", "B. return", "C. include"],
            answer: 0,
            explanation: "A switch statement matches a value against multiple case labels."
        }
    ],
    lesson6Completed: [
        {
            q: "Which loop is guaranteed to execute its body at least once?",
            options: ["A. for", "B. while", "C. do-while"],
            answer: 2,
            explanation: "do-while checks its condition after the loop body runs."
        },
        {
            q: "Which statement immediately stops and exits a loop?",
            options: ["A. break", "B. continue", "C. next"],
            answer: 0,
            explanation: "break exits the nearest enclosing loop immediately."
        },
        {
            q: "What does the continue statement do inside a loop?",
            options: ["A. Restarts the entire program", "B. Skips the rest of the current iteration", "C. Deletes the loop counter"],
            answer: 1,
            explanation: "continue jumps straight to the next iteration of the loop."
        }
    ],
    lesson7Completed: [
        {
            q: "Which keyword sends a value back from a function?",
            options: ["A. return", "B. break", "C. continue"],
            answer: 0,
            explanation: "return sends a value back to the place where the function was called."
        },
        {
            q: "Which return type means a function does not return any value?",
            options: ["A. int", "B. void", "C. char"],
            answer: 1,
            explanation: "void indicates that a function performs an action without returning a value."
        },
        {
            q: "What is a main benefit of using functions in C?",
            options: ["A. It organizes code into reusable blocks", "B. It removes the need for main()", "C. It prevents using variables"],
            answer: 0,
            explanation: "Functions make programs easier to read, test, and reuse."
        }
    ],
    lesson8Completed: [
        {
            q: "What is the index of the first element in a C array?",
            options: ["A. 0", "B. 1", "C. -1"],
            answer: 0,
            explanation: "C arrays use zero-based indexing, so the first element is at index 0."
        },
        {
            q: "In C, what special character marks the end of a string?",
            options: ["A. '\n'", "B. '\0' (null character)", "C. '.'"],
            answer: 1,
            explanation: "Strings in C are character arrays terminated by the null character '\0'."
        },
        {
            q: "For int nums[5], what is the index of the last element?",
            options: ["A. 4", "B. 5", "C. 6"],
            answer: 0,
            explanation: "An array of 5 elements uses indices 0, 1, 2, 3, and 4."
        }
    ],
    lesson9Completed: [
        {
            q: "What does the & operator do when placed before a variable?",
            options: ["A. Gets its address", "B. Deletes it", "C. Multiplies it"],
            answer: 0,
            explanation: "The address-of operator & produces the memory address of a variable."
        },
        {
            q: "What does a pointer variable store?",
            options: ["A. A memory address", "B. A whole program", "C. A file name"],
            answer: 0,
            explanation: "Pointers hold the memory address of another variable."
        },
        {
            q: "Which operator accesses the value stored at a pointer's address?",
            options: ["A. * (dereference)", "B. #", "C. %"],
            answer: 0,
            explanation: "Dereferencing with * reads or modifies the value the pointer points to."
        }
    ],
    lesson10Completed: [
        {
            q: "Which operator accesses a member of a normal structure variable?",
            options: ["A. . (dot)", "B. &", "C. %"],
            answer: 0,
            explanation: "The dot operator accesses a structure member, such as student.id."
        },
        {
            q: "How is a union different from a struct?",
            options: ["A. Union members share the same memory location", "B. Unions can only hold int values", "C. Structs cannot hold char arrays"],
            answer: 0,
            explanation: "In a union, all members share memory, so only one holds a value at a time."
        },
        {
            q: "Why are structures useful in C?",
            options: ["A. They group related variables of different types together", "B. They automatically connect to the internet", "C. They replace all loops"],
            answer: 0,
            explanation: "A struct lets you bundle related fields like id, name, and marks in one type."
        }
    ],
    lesson11Completed: [
        {
            q: "Which function releases memory allocated dynamically?",
            options: ["A. printf()", "B. free()", "C. scanf()"],
            answer: 1,
            explanation: "free() releases a dynamically allocated memory block."
        },
        {
            q: "Which header file provides malloc(), calloc(), and free()?",
            options: ["A. <stdio.h>", "B. <stdlib.h>", "C. <string.h>"],
            answer: 1,
            explanation: "Dynamic memory management functions are declared in <stdlib.h>."
        },
        {
            q: "What should you check right after calling malloc()?",
            options: ["A. Whether the returned pointer is NULL", "B. Whether the screen is bright", "C. Whether the file extension is .c"],
            answer: 0,
            explanation: "malloc() returns NULL if memory allocation fails, so always check before using it."
        }
    ],
    lesson12Completed: [
        {
            q: "Which function opens a file in C?",
            options: ["A. fopen()", "B. openfile()", "C. file_start()"],
            answer: 0,
            explanation: "fopen() opens a file and returns a FILE pointer when successful."
        },
        {
            q: "Which mode opens a file for writing (creating or overwriting it)?",
            options: ["A. \"r\"", "B. \"w\"", "C. \"x\""],
            answer: 1,
            explanation: "\"w\" opens a file for writing and creates it if it does not exist."
        },
        {
            q: "Which function should you call when you are done using a file?",
            options: ["A. fclose()", "B. fend()", "C. fstop()"],
            answer: 0,
            explanation: "fclose() saves buffered changes and properly releases the file handle."
        }
    ],
    lesson13Completed: [
        {
            q: "What should you do after writing a program?",
            options: ["A. Never test it", "B. Compile and test it with different inputs", "C. Delete the source code"],
            answer: 1,
            explanation: "Compiling and testing with different inputs helps find errors and edge cases."
        },
        {
            q: "What is the best way to build a bigger C project?",
            options: ["A. Break it into small steps and functions", "B. Write everything without testing", "C. Avoid comments forever"],
            answer: 0,
            explanation: "Breaking a project into smaller pieces makes it much easier to build and debug."
        },
        {
            q: "What is a helpful habit when fixing a bug in your code?",
            options: ["A. Read compiler warnings and error messages carefully", "B. Guess randomly without running the code", "C. Rename the file repeatedly"],
            answer: 0,
            explanation: "Compiler messages usually point right to the line and cause of the problem."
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
            ? "Congratulations! You finished all 13 levels!"
            : "Complete all 13 lessons (" + completedLessons + "/" + LESSON_KEYS.length + ")."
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
        if (pre.parentElement && pre.parentElement.classList.contains("code-block")) {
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
