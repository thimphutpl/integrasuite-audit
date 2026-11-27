
(() => {
    // Match your existing AMS onboarding step titles.
    const AMS_ICONS = {
        "Plan your first audit": "data-table-duotone",
        "Prepare your audit": "website-browser-duotone",
        "Start your audit": "system-monitor-duotone",
        "Assess audit risks": "automation-cycle-duotone",
        "Document audit findings": "code-app-duotone",
        "Track corrective actions": "users-duotone",
    };

    function updateAMSIcons() {
        // Apply only on AMS Home.
        if (!window.location.pathname.includes("/desk/ams/ams-home")) {
            return;
        }

        if (!window.frappe?.utils?.icon) return;

        document.querySelectorAll(".onboarding-step").forEach((row) => {
            const title = row.querySelector(".step-title")?.textContent?.trim();
            const iconName = AMS_ICONS[title];

            if (!iconName) return;

            // Preserve Frappe's completion/skipped status icons.
            if (row.querySelector(".step-skipped:not(.hidden)")) return;

            const iconContainer = row.querySelector(".step-icon");
            if (!iconContainer) return;

            const current = iconContainer.querySelector(
                "svg[data-ams-custom-icon]"
            );

            if (current?.getAttribute("data-ams-custom-icon") === iconName) {
                return;
            }

            iconContainer.innerHTML = frappe.utils.icon(iconName, "sm");

            const svg = iconContainer.querySelector("svg");
            if (svg) {
                svg.setAttribute("data-ams-custom-icon", iconName);
            }
        });
    }

    function start() {
        const observer = new MutationObserver(updateAMSIcons);

        observer.observe(document.body, {
            childList: true,
            subtree: true,
        });

        updateAMSIcons();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();
