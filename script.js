
/* =========================================
   VTX - VIRTUAL TASK EXCHANGE
   MAIN JAVASCRIPT
========================================= */

/*
 IMPORTANT:
 This is frontend demonstration code.
 Balances, VIP upgrades, task rewards and
 referrals are NOT real financial transactions.

 Supabase integration will be added later.
*/

"use strict";

/* =========================================
   1. VTX CONFIGURATION
========================================= */

const VTX_CONFIG = {
    name: "Virtual Task Exchange",
    currency: "UGX",

    // Add your official Telegram support link later.
    telegramLink: "",

    // Demo member information.
    member: {
        name: "Member",
        phone: "+256 XXX XXX XXX",
        id: "VTX000001",
        balance: 0,
        activeVip: 0
    },

    taskReward: 440,
    dailyTasks: 5
};


/* =========================================
   2. VIP PACKAGE DATA
========================================= */

const vipPackages = [
    { level: 1, price: 40400, daily: 3555.20 },
    { level: 2, price: 78000, daily: 6864 },
    { level: 3, price: 125000, daily: 11000 },
    { level: 4, price: 250000, daily: 22000 },
    { level: 5, price: 360000, daily: 31680 },
    { level: 6, price: 540000, daily: 47520 },
    { level: 7, price: 720000, daily: 63360 },
    { level: 8, price: 1080000, daily: 95040 },
    { level: 9, price: 1450000, daily: 127600 },
    { level: 10, price: 2090000, daily: 183920 },
    { level: 11, price: 3500000, daily: 308000 },
    { level: 12, price: 5600000, daily: 492800 }
];


/* =========================================
   3. REFERRAL REWARD DATA
========================================= */

const referralRewards = [
    { level: 1, price: 40400, first: 5600, upgrade: 0 },
    { level: 2, price: 78000, first: 10800, upgrade: 5200 },
    { level: 3, price: 125000, first: 17300, upgrade: 6500 },
    { level: 4, price: 250000, first: 34600, upgrade: 17300 },
    { level: 5, price: 360000, first: 49800, upgrade: 15200 },
    { level: 6, price: 540000, first: 74800, upgrade: 25000 },
    { level: 7, price: 720000, first: 99700, upgrade: 24900 },
    { level: 8, price: 1080000, first: 149500, upgrade: 49800 },
    { level: 9, price: 1450000, first: 200800, upgrade: 51300 },
    { level: 10, price: 2090000, first: 289400, upgrade: 88600 },
    { level: 11, price: 3500000, first: 484600, upgrade: 195200 },
    { level: 12, price: 5600000, first: 775400, upgrade: 290800 }
];


/* =========================================
   4. DEMO TASK DATA
========================================= */

const tasks = [
    {
        id: 1,
        title: "Daily Engagement",
        description: "Complete your daily platform engagement activity.",
        reward: 440,
        completed: false
    },
    {
        id: 2,
        title: "Daily Participation",
        description: "Participate in today's VTX activity.",
        reward: 440,
        completed: false
    },
    {
        id: 3,
        title: "Platform Activity",
        description: "Complete the assigned platform activity.",
        reward: 440,
        completed: false
    },
    {
        id: 4,
        title: "Member Activity",
        description: "Complete your assigned member activity.",
        reward: 440,
        completed: false
    },
    {
        id: 5,
        title: "Daily Challenge",
        description: "Finish the final activity assigned for today.",
        reward: 440,
        completed: false
    }
];


/* =========================================
   5. DEMO ACCOUNT DATA
========================================= */

const accountData = {
    todayEarnings: 0,
    weeklyEarnings: 0,
    monthlyEarnings: 0,
    referralCommission: 0,
    totalWithdrawn: 0,
    totalReferrals: 0,
    totalReferralRewards: 0
};


/* =========================================
   6. HELPER FUNCTIONS
========================================= */

function formatMoney(amount) {
    return "UGX " + Number(amount || 0).toLocaleString(
        "en-UG",
        {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        }
    );
}


function getElement(id) {
    return document.getElementById(id);
}


function setText(id, value) {
    const element = getElement(id);

    if (element) {
        element.textContent = value;
    }
}


/* =========================================
   7. PAGE NAVIGATION
========================================= */

function navigateTo(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = getElement(pageId);

    if (!selectedPage) {
        console.error("Page not found:", pageId);
        return;
    }

    selectedPage.classList.add("active");

    const navigationItems = document.querySelectorAll(".nav-item");

    navigationItems.forEach(item => {
        item.classList.remove("active");

        if (item.dataset.page === pageId) {
            item.classList.add("active");
        }
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (pageId === "profilePage") {
        updateProfile();
    }

    if (pageId === "taskPage") {
        updateTaskProgress();
    }

    if (pageId === "packagePage") {
        updateVipDisplay();
    }
}


/* =========================================
   8. HOME CAROUSEL
========================================= */

let currentSlide = 0;
let carouselTimer = null;

function showCarouselSlide(index) {

    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".carousel-dot");

    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
    });
}


function startCarousel() {

    if (carouselTimer) {
        clearInterval(carouselTimer);
    }

    carouselTimer = setInterval(() => {
        showCarouselSlide(currentSlide + 1);
    }, 4500);
}


function initializeCarousel() {

    const dots = document.querySelectorAll(".carousel-dot");

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showCarouselSlide(index);
            startCarousel();
        });
    });

    const carousel = getElement("homeCarousel");

    if (carousel) {

        let touchStartX = 0;
        let touchEndX = 0;

        carousel.addEventListener("touchstart", event => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        carousel.addEventListener("touchend", event => {
            touchEndX = event.changedTouches[0].screenX;

            const difference = touchStartX - touchEndX;

            if (Math.abs(difference) > 40) {
                showCarouselSlide(
                    difference > 0
                        ? currentSlide + 1
                        : currentSlide - 1
                );

                startCarousel();
            }
        }, { passive: true });
    }

    showCarouselSlide(0);
    startCarousel();
}


/* =========================================
   9. ACCOUNT DISPLAY
========================================= */

function updateAccountDisplay() {

    setText("memberName", VTX_CONFIG.member.name);
    setText("profileName", VTX_CONFIG.member.name);
    setText("profilePhone", VTX_CONFIG.member.phone);
    setText("memberId", VTX_CONFIG.member.id);

    const initial = VTX_CONFIG.member.name.charAt(0).toUpperCase() || "M";

    setText("profileAvatar", initial);
    setText("profileBalance", formatMoney(VTX_CONFIG.member.balance));
    setText("homeBalance", formatMoney(VTX_CONFIG.member.balance));

    updateVipDisplay();
    updateProfile();
}


/* =========================================
   10. VIP PACKAGE INFORMATION
========================================= */

function updateVipDisplay() {

    const currentVip = VTX_CONFIG.member.activeVip;

    if (currentVip > 0) {
        setText("currentVip", "VIP " + currentVip);
        setText("profileVip", "VIP " + currentVip);
    } else {
        setText("currentVip", "No Active VIP");
        setText("profileVip", "No Active VIP");
    }
}


/* =========================================
   11. VIP IMPORTANT INFORMATION
========================================= */

function showVipInformation() {

    const content = `
        <h2>Important VIP Information</h2>

        <p>1. Only one VIP package can be active at a time.</p>

        <p>2. You must have enough available balance for the full price of your new VIP package.</p>

        <p>3. The full price of the new VIP package will be deducted from your available balance.</p>

        <div style="
            background:#dcfce7;
            padding:13px;
            border-radius:10px;
            margin:12px 0;
        ">
            <strong style="color:#14532d;">
                4. Previous VIP Refund
            </strong>

            <p style="color:#14532d;margin-top:7px;">
                When upgrading, the full original purchase price of your previous VIP package will be refunded to your available balance.
            </p>
        </div>

        <button onclick="closeModal()">I Understand</button>
    `;

    openModal(content);
}


/* =========================================
   12. VIP UPGRADE DEMONSTRATION
========================================= */

function upgradeVip(level) {

    const selectedVip = vipPackages.find(
        vip => vip.level === level
    );

    if (!selectedVip || level > 10) {
        showToast("This VIP package is not yet available.");
        return;
    }

    const currentVip = VTX_CONFIG.member.activeVip;

    if (currentVip > 0 && level < currentVip) {
        showToast(
            "Downgrade not allowed. Please select a higher VIP package."
        );
        return;
    }

    if (currentVip === level) {
        showToast("You already have this VIP package.");
        return;
    }

    if (VTX_CONFIG.member.balance < selectedVip.price) {
        showToast(
            "Insufficient available balance. Please recharge your account."
        );
        return;
    }

    const previousVip = vipPackages.find(
        vip => vip.level === currentVip
    );

    const previousRefund = previousVip
        ? previousVip.price
        : 0;

    const finalBalance =
        VTX_CONFIG.member.balance -
        selectedVip.price +
        previousRefund;

    const content = `
        <h2>Confirm VIP Upgrade</h2>

        <p>Selected package: <strong>VIP ${level}</strong></p>

        <p>New package price: <strong>${formatMoney(selectedVip.price)}</strong></p>

        <p>Previous VIP refund: <strong>${formatMoney(previousRefund)}</strong></p>

        <p>New available balance: <strong>${formatMoney(finalBalance)}</strong></p>

        <p>This is a frontend demonstration. No real purchase will be processed.</p>

        <button onclick="closeModal(); showToast('Demo only: VIP upgrades are not connected yet.')">
            Close
        </button>
    `;

    openModal(content);
}


/* =========================================
   13. TASK COMPLETION
========================================= */

function completeTask(taskId) {

    const task = tasks.find(
        item => item.id === taskId
    );

    if (!task) return;

    if (task.completed) {
        showToast("You have already completed this task.");
        return;
    }

    /*
     * DEMO ONLY.
     * Real task rewards will be credited through
     * a secure Supabase server-side operation.
     */

    task.completed = true;

    accountData.todayEarnings += task.reward;
    accountData.weeklyEarnings += task.reward;
    accountData.monthlyEarnings += task.reward;

    const taskCard = document.querySelector(
        `[data-task-id="${taskId}"]`
    );

    if (taskCard) {

        taskCard.classList.add("completed");

        const button = taskCard.querySelector(
            ".do-task-button"
        );

        if (button) {
            button.textContent = "✓ Completed";
            button.disabled = true;
        }
    }

    updateTaskProgress();
    updateProfile();

    showToast(
        "Demo task completed! " + formatMoney(task.reward)
    );
}


/* =========================================
   14. TASK PROGRESS
========================================= */

function updateTaskProgress() {

    const completedTasks = tasks.filter(
        task => task.completed
    ).length;

    const totalTasks = tasks.length;

    const earned = tasks
        .filter(task => task.completed)
        .reduce((sum, task) => sum + task.reward, 0);

    const percentage = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    setText(
        "taskProgressText",
        `${completedTasks} / ${totalTasks} Tasks`
    );

    setText(
        "taskProgressPercent",
        percentage + "%"
    );

    setText(
        "taskEarned",
        formatMoney(earned)
    );

    setText(
        "profileTaskProgress",
        `${completedTasks} / ${totalTasks} Completed`
    );

    const progressFill = getElement("taskProgressFill");

    if (progressFill) {
        progressFill.style.width = percentage + "%";
    }

    const progressCircle = getElement("taskProgressCircle");

    if (progressCircle) {
        progressCircle.style.borderColor =
            percentage === 100 ? "#86efac" : "rgba(255,255,255,.8)";
    }
}


/* =========================================
   15. PROFILE INFORMATION
========================================= */

function updateProfile() {

    setText(
        "profileBalance",
        formatMoney(VTX_CONFIG.member.balance)
    );

    setText(
        "homeBalance",
        formatMoney(VTX_CONFIG.member.balance)
    );

    setText(
        "todayEarnings",
        formatMoney(accountData.todayEarnings)
    );

    setText(
        "weeklyEarnings",
        formatMoney(accountData.weeklyEarnings)
    );

    setText(
        "monthlyEarnings",
        formatMoney(accountData.monthlyEarnings)
    );

    setText(
        "referralCommission",
        formatMoney(accountData.referralCommission)
    );

    setText(
        "totalWithdrawn",
        formatMoney(accountData.totalWithdrawn)
    );

    setText(
        "totalReferrals",
        accountData.totalReferrals
    );

    setText(
        "totalReferralRewards",
        formatMoney(accountData.totalReferralRewards)
    );

    updateVipDisplay();
}


/* =========================================
   16. REFERRAL LINK
========================================= */

function getReferralLink() {

    const baseUrl = window.location.origin;

    return baseUrl +
        "/?ref=" +
        encodeURIComponent(VTX_CONFIG.member.id);
}


function initializeReferralLink() {

    const input = getElement("referralLink");

    if (input) {
        input.value = getReferralLink();
    }
}


async function copyReferralLink() {

    const link = getReferralLink();

    try {

        await navigator.clipboard.writeText(link);

        showToast("Referral link copied!");

    } catch (error) {

        const input = getElement("referralLink");

        if (input) {
            input.value = link;
            input.select();

            const copied = document.execCommand("copy");

            showToast(
                copied
                    ? "Referral link copied!"
                    : "Please copy the referral link manually."
            );
        }
    }
}


/* =========================================
   17. SHARE REFERRAL LINK
========================================= */

async function shareReferralLink() {

    const link = getReferralLink();

    const shareData = {
        title: "Join VTX",
        text: "Join Virtual Task Exchange!",
        url: link
    };

    if (navigator.share) {

        try {
            await navigator.share(shareData);
        } catch (error) {
            if (error.name !== "AbortError") {
                showToast("Unable to share right now.");
            }
        }

    } else {

        await copyReferralLink();

        showToast("Link copied. You can share it with friends.");
    }
}


/* =========================================
   18. DOWNLOAD REWARD CHART
========================================= */

function downloadRewardChart() {

    const table = document.querySelector(".reward-table");

    if (!table) return;

    const csv = [];

    table.querySelectorAll("tr").forEach(row => {

        const cells = Array.from(
            row.querySelectorAll("th, td")
        );

        const values = cells.map(cell => {
            return '"' + cell.textContent.trim().replace(/"/g, '""') + '"';
        });

        csv.push(values.join(","));
    });

    const blob = new Blob(
        ["\uFEFF" + csv.join("\n")],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "VTX-VIP-Reward-Chart.csv";

    document.body.appendChild(link);

    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showToast("Reward chart downloaded.");
}


/* =========================================
   19. RECHARGE
========================================= */

function showRecharge() {

    const content = `
        <h2>Recharge Account</h2>

        <p>Recharge options will be connected when VTX payment integration is ready.</p>

        <p>Supported payment methods planned: MTN Mobile Money and Airtel Money.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   20. WITHDRAWAL
========================================= */

function showWithdraw() {

    const content = `
        <h2>Withdraw Funds</h2>

        <p>Your withdrawal form and payment processing will be connected to the VTX backend later.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   21. TRANSACTION HISTORY
========================================= */

function showTransactions() {

    const content = `
        <h2>Transaction History</h2>

        <p>Your recharge, withdrawal, VIP purchase and task reward records will appear here once the database is connected.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   22. SUPPORT - TELEGRAM
========================================= */

function showSupport() {

    if (VTX_CONFIG.telegramLink) {

        window.open(
            VTX_CONFIG.telegramLink,
            "_blank",
            "noopener,noreferrer"
        );

        return;
    }

    const content = `
        <h2>VTX Support</h2>

        <p>Our Telegram support link will be added here.</p>

        <p>You will be able to contact VTX support directly through Telegram.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   23. NOTIFICATIONS
========================================= */

function showNotifications() {

    const content = `
        <h2>VTX Notifications</h2>

        <p>You will receive your VTX announcements and account notifications here.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   24. SETTINGS
========================================= */

function showSettings() {

    const content = `
        <h2>Account Settings</h2>

        <p>Your profile settings, password management and account preferences will be available here.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   25. LOGOUT
========================================= */

function logoutMember() {

    const content = `
        <h2>Logout</h2>

        <p>Authentication has not yet been connected to VTX.</p>

        <p>The secure logout function will be added when Supabase authentication is implemented.</p>

        <button onclick="closeModal()">Close</button>
    `;

    openModal(content);
}


/* =========================================
   26. GENERAL MODAL
========================================= */

function openModal(content) {

    const modal = getElement("generalModal");
    const modalContent = getElement("modalContent");

    if (!modal || !modalContent) return;

    modalContent.innerHTML = content;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}


function closeModal() {

    const modal = getElement("generalModal");

    if (!modal) return;

    modal.classList.remove("show");

    document.body.style.overflow = "";
}


/* =========================================
   27. TOAST MESSAGE
========================================= */

let toastTimer = null;

function showToast(message) {

    const toast = getElement("toastMessage");

    if (!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    if (toastTimer) {
        clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}


/* =========================================
   28. MODAL OUTSIDE CLICK
========================================= */

function initializeModal() {

    const modal = getElement("generalModal");

    if (!modal) return;

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });

}


/* =========================================
   29. ACTIVITY TICKER
========================================= */

function initializeActivityTicker() {

    const ticker = getElement("activityTicker");

    if (!ticker) return;

    ticker.textContent =
        "Welcome to Virtual Task Exchange! Complete your daily tasks and explore your VTX membership.";
}


/* =========================================
   30. INITIALIZE VTX
========================================= */

function initializeVTX() {

    updateAccountDisplay();

    updateTaskProgress();

    initializeCarousel();

    initializeReferralLink();

    initializeActivityTicker();

    initializeModal();

    setText(
        "taskDateLabel",
        "Daily Tasks"
    );

    console.log(
        "VTX frontend initialized successfully."
    );
}


/* =========================================
   31. START APPLICATION
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeVTX
);

