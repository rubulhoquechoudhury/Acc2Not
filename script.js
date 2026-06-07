/* ==========================================================================
   ACC2NOT Premium Core Logic (GSAP + Lenis + Simulator State Engine)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Preloader Simulative Progress ---
  const preloader = document.querySelector(".preloader");
  const preloaderBar = document.getElementById("preloader-progress-bar");
  const preloaderPct = document.getElementById("preloader-percentage");
  const preloaderStep = document.getElementById("preloader-step");

  const loaderSteps = [
    { pct: 15, msg: "> Initializing ACC2NOT AI Neural Core..." },
    { pct: 38, msg: "> Calibrating Drowsiness & Fatigue Vision Models..." },
    { pct: 60, msg: "> Connecting Standalone Cellular IoT SOS Gateway..." },
    { pct: 85, msg: "> Establishing Safe-GPS Coordinate Tracking..." },
    { pct: 100, msg: "> ACC2NOT Active. Your silent mobility guardian is online." }
  ];

  let currentProgress = 0;
  let stepIndex = 0;

  function simulateLoading() {
    if (currentProgress < 100) {
      currentProgress += Math.floor(Math.random() * 3) + 1;
      if (currentProgress > 100) currentProgress = 100;

      // Update progress visuals
      if (preloaderBar) preloaderBar.style.width = `${currentProgress}%`;
      if (preloaderPct) preloaderPct.textContent = `${String(currentProgress).padStart(2, '0')}%`;

      // Update text logs based on progress threshold
      if (stepIndex < loaderSteps.length && currentProgress >= loaderSteps[stepIndex].pct) {
        if (preloaderStep) {
          preloaderStep.style.opacity = 0;
          setTimeout(() => {
            preloaderStep.textContent = loaderSteps[stepIndex].msg;
            preloaderStep.style.opacity = 1;
            stepIndex++;
          }, 150);
        } else {
          stepIndex++;
        }
      }

      const nextDelay = currentProgress > 80 ? 30 : 15;
      setTimeout(simulateLoading, nextDelay);
    } else {
      // Outro animation once loaded
      setTimeout(() => {
        if (typeof gsap !== "undefined") {
          gsap.to(preloader, {
            yPercent: -100,
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: () => {
              preloader.style.display = "none";
              // Trigger hero animations once preloader exits
              triggerHeroAnimations();
            }
          });
        } else {
          preloader.style.opacity = 0;
          preloader.style.visibility = "hidden";
          setTimeout(() => preloader.style.display = "none", 500);
        }
      }, 500);
    }
  }

  // Start preloader simulation
  simulateLoading();

  // --- 2. Lenis Smooth Scrolling ---
  let lenisInstance;
  if (typeof Lenis !== "undefined") {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenisInstance.on("scroll", () => {
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.update();
      }
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // --- 3. Hardware-Accelerated Lerp Cursor ---
  const cursor = document.querySelector(".custom-cursor");
  const cursorDot = document.querySelector(".custom-cursor-dot");

  let mouseX = 0, mouseY = 0;     // Real mouse coordinates
  let cursorX = 0, cursorY = 0;   // Interpolated trailing coordinates

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Fast dot directly follows pointer
    if (cursorDot) {
      gsap.set(cursorDot, { x: mouseX, y: mouseY });
    }
  });

  // Smooth trailing circular outline with linear interpolation (lerp)
  function renderCursor() {
    const lerpFactor = 0.15;
    cursorX += (mouseX - cursorX) * lerpFactor;
    cursorY += (mouseY - cursorY) * lerpFactor;

    if (cursor) {
      gsap.set(cursor, { x: cursorX, y: cursorY });
    }
    requestAnimationFrame(renderCursor);
  }
  
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    requestAnimationFrame(renderCursor);

    // Hover listeners to resize cursor
    const hoverElements = "a, button, .app-element, .logo-link, #trigger-impact-btn, .map-meta-link, .nav-toggle";
    document.body.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverElements)) {
        document.body.classList.add("hover-link");
      }
    });

    document.body.addEventListener("mouseout", (e) => {
      if (!e.target.closest(hoverElements)) {
        document.body.classList.remove("hover-link");
      }
    });
  }

  // --- 4. Interactive 3D Card Tilt ---
  const tiltCards = document.querySelectorAll(".tilt-element");
  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside card
      const y = e.clientY - rect.top;  // y position inside card

      // Calculate angles based on mouse offsets from center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 12; // tilt max 12deg
      const rotateX = -((y - centerY) / centerY) * 12;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        scale: 1.02,
        duration: 0.3,
        ease: "power2.out",
        transformPerspective: 1000
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.5,
        ease: "power2.out"
      });
    });
  });

  // --- 5. Mouse-Follow Glow Borders ---
  const glowContainers = document.querySelectorAll(".mouse-glow");
  glowContainers.forEach((container) => {
    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      container.style.setProperty("--mouse-x", `${x}px`);
      container.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // --- 6. Accident Alert Simulator State Machine ---
  const triggerBtn = document.getElementById("trigger-impact-btn");
  const cancelBtn = document.getElementById("cancel-sos-btn");
  const cancelCountdown = document.getElementById("cancel-countdown");
  const simIndicator = document.getElementById("sim-indicator");
  const simStatus = document.getElementById("sim-status-lbl");
  
  // Readings
  const simSpeed = document.getElementById("sim-speed");
  const simGForce = document.getElementById("sim-gforce");
  const simGPS = document.getElementById("sim-gps");
  const terminalOutput = document.getElementById("terminal-output");

  // Phone Screens & Notifications
  const phoneHome = document.getElementById("phone-screen-home");
  const phoneChat = document.getElementById("phone-screen-chat");
  const phoneNotif = document.getElementById("phone-notification");
  const chatMessages = document.getElementById("chat-messages-container");
  const whatsappIcon = document.getElementById("whatsapp-icon-btn");
  const chatBackArrow = document.getElementById("chat-back-arrow");

  let sosActive = false;
  let countdownTimer;
  let timeRemaining = 5;

  function appendTerminalLog(text, colorClass = "") {
    if (!terminalOutput) return;
    const logLine = document.createElement("div");
    logLine.className = `log-line ${colorClass}`;
    logLine.textContent = `> ${text}`;
    terminalOutput.appendChild(logLine);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function startSOSSequence() {
    if (sosActive) return;
    sosActive = true;

    appendTerminalLog("WARNING: COLLISION EVENT REGISTERED", "text-red");
    appendTerminalLog("Speed deceleration vector matched crash profile.", "text-yellow");
    appendTerminalLog("Initiating SOS validation count: 5 seconds.", "text-yellow");

    // Re-style simulator panel to red alert
    simIndicator.className = "pulse-indicator status-incident";
    simStatus.textContent = "🚨 COLLISION REGISTERED! SENDING SOS...";
    simStatus.style.color = "var(--accent-red)";
    
    // Shake animation on Console panel
    const consolePanel = document.querySelector(".console-panel");
    if (consolePanel) {
      consolePanel.classList.add("shake-effect");
      setTimeout(() => consolePanel.classList.remove("shake-effect"), 600);
    }

    // Telemetry impact updates
    let currentSpeed = 58;
    const speedInterval = setInterval(() => {
      if (currentSpeed > 0) {
        currentSpeed -= Math.floor(Math.random() * 12) + 8;
        if (currentSpeed < 0) currentSpeed = 0;
        simSpeed.textContent = `${currentSpeed} km/h`;
      } else {
        clearInterval(speedInterval);
      }
    }, 80);

    simGForce.textContent = "14.82 G";
    simGForce.style.color = "var(--accent-red)";

    // Swapping Actions
    triggerBtn.classList.add("hidden");
    cancelBtn.classList.remove("hidden");

    timeRemaining = 5;
    cancelCountdown.textContent = `${timeRemaining}s`;

    countdownTimer = setInterval(() => {
      timeRemaining--;
      cancelCountdown.textContent = `${timeRemaining}s`;

      if (timeRemaining <= 0) {
        clearInterval(countdownTimer);
        dispatchSOSAlert();
      }
    }, 1000);
  }

  function cancelSOS() {
    if (!sosActive) return;
    clearInterval(countdownTimer);
    sosActive = false;

    // Reset Console
    simIndicator.className = "pulse-indicator status-online";
    simStatus.textContent = "SYSTEM CONNECTED & MONITORING";
    simStatus.style.color = "var(--text-main)";
    
    simSpeed.textContent = "58 km/h";
    simGForce.textContent = "1.02 G";
    simGForce.style.color = "var(--accent-cyan)";
    
    triggerBtn.classList.remove("hidden");
    cancelBtn.classList.add("hidden");

    appendTerminalLog("SOS CANCELED: Verified false alarm by owner.", "text-green");
    appendTerminalLog("Resuming passive accelerometer monitoring.");
  }

  function dispatchSOSAlert() {
    cancelBtn.classList.add("hidden");
    appendTerminalLog("[dispatch] CONNECTING TO EMERGENCY DISPATCH GATEWAY...", "text-blue");
    
    setTimeout(() => {
      appendTerminalLog("[dispatch] CRITICAL DATA SENT: Speed=58km/h, Force=14.82G", "text-red");
      appendTerminalLog("[dispatch] LatLng payload locked: 26.1425° N, 91.7381° E", "text-blue");
      appendTerminalLog("[dispatch] SOS Broadcast completed to next of kin, hospitals & police.", "text-green");
      
      // Update System Label
      simStatus.textContent = "✅ SOS TRANSMITTED SUCCESSFULLY";
      simStatus.style.color = "var(--accent-green)";

      // Re-enable original button after delay
      setTimeout(() => {
        triggerBtn.classList.remove("hidden");
        simIndicator.className = "pulse-indicator status-online";
        simStatus.textContent = "SYSTEM CONNECTED & MONITORING";
        simStatus.style.color = "var(--text-main)";
        simSpeed.textContent = "58 km/h";
        simGForce.textContent = "1.02 G";
        simGForce.style.color = "var(--accent-cyan)";
        sosActive = false;
      }, 7000);

      // Trigger Phone push notification banner
      triggerPhoneNotification();
    }, 1200);
  }

  function triggerPhoneNotification() {
    if (!phoneNotif) return;
    phoneNotif.classList.remove("hidden");
    setTimeout(() => {
      phoneNotif.classList.add("visible");
    }, 100);

    // Build chat message stack ready for transition
    const chatScroller = document.getElementById("chat-messages-container");
    if (chatScroller) {
      // Remove previous mock chat messages if any
      const oldBubbles = chatScroller.querySelectorAll(".msg-bubble, .chat-system-date");
      oldBubbles.forEach(e => e.remove());

      // Add fresh messages
      const dateHeader = document.createElement("div");
      dateHeader.className = "chat-system-date";
      dateHeader.textContent = "TODAY";
      chatScroller.appendChild(dateHeader);

      const infoBubble = document.createElement("div");
      infoBubble.className = "msg-bubble system-info-bubble";
      infoBubble.textContent = "Messages to this chat are protected by cellular IoT encryption protocols.";
      chatScroller.appendChild(infoBubble);

      // Appending alert details
      setTimeout(() => {
        const sosMsg = document.createElement("div");
        sosMsg.className = "msg-bubble msg-incoming";
        sosMsg.innerHTML = `🚨 <strong>ACC2NOT SOS DISPATCH</strong><br>Collision detected involving <strong>Vehicle #AS-01-9231</strong>.<br>Force: 14.82 G.<br>Emergency services dispatched.`;
        chatScroller.appendChild(sosMsg);
        chatScroller.scrollTop = chatScroller.scrollHeight;
      }, 500);

      setTimeout(() => {
        const mapCard = document.createElement("div");
        mapCard.className = "msg-location-card";
        mapCard.innerHTML = `
          <div class="map-preview">
            <i class="fas fa-location-dot"></i>
          </div>
          <div class="map-meta-body">
            <span class="map-meta-title">Accident Coordinate Lock</span>
            <span class="map-meta-desc">Assam, India • 26.1425° N, 91.7381° E</span>
            <a href="https://maps.google.com/?q=26.1425,91.7381" target="_blank" class="map-meta-link">
              <i class="fas fa-map-marked-alt"></i> Navigate in Google Maps
            </a>
          </div>
        `;
        chatScroller.appendChild(mapCard);
        chatScroller.scrollTop = chatScroller.scrollHeight;
      }, 1200);

      setTimeout(() => {
        const relativeReply = document.createElement("div");
        relativeReply.className = "msg-bubble msg-incoming";
        relativeReply.style.alignSelf = "flex-end";
        relativeReply.style.backgroundColor = "var(--accent-red)";
        relativeReply.style.color = "#ffffff";
        relativeReply.style.borderBottomLeftRadius = "12px";
        relativeReply.style.borderBottomRightRadius = "2px";
        relativeReply.style.boxShadow = "0 3px 10px rgba(255, 51, 102, 0.2)";
        relativeReply.innerHTML = `Oh my God! I've received the coordinates, calling the highway authority now!`;
        chatScroller.appendChild(relativeReply);
        chatScroller.scrollTop = chatScroller.scrollHeight;
      }, 2400);
    }
  }

  // Simulator Event Bindings
  if (triggerBtn) triggerBtn.addEventListener("click", startSOSSequence);
  if (cancelBtn) cancelBtn.addEventListener("click", cancelSOS);

  // Phone view routing
  function switchToChat() {
    phoneHome.classList.remove("active");
    phoneHome.classList.add("hidden");
    phoneChat.classList.remove("hidden");
    phoneChat.classList.add("active");
    
    // Hide notification banner if visible
    if (phoneNotif) {
      phoneNotif.classList.remove("visible");
      setTimeout(() => phoneNotif.classList.add("hidden"), 300);
    }
  }

  function switchToHome() {
    phoneChat.classList.remove("active");
    phoneChat.classList.add("hidden");
    phoneHome.classList.remove("hidden");
    phoneHome.classList.add("active");
  }

  if (whatsappIcon) whatsappIcon.addEventListener("click", switchToChat);
  if (phoneNotif) phoneNotif.addEventListener("click", switchToChat);
  if (chatBackArrow) chatBackArrow.addEventListener("click", switchToHome);

  // --- 7. Nav Links smooth router ---
  document.querySelectorAll('.nav-link, .hero-cta a[href^="#"], .logo-link, .footer-content a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      event.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      const headerOffset = document.querySelector(".site-header").offsetHeight || 72;
      const elementPosition = target.getBoundingClientRect().top;
      
      // Calculate offset utilizing Lenis if active, else native window scroll
      if (lenisInstance) {
        lenisInstance.scrollTo(target, {
          offset: -headerOffset,
          duration: 1.2
        });
      } else {
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }

      // Close mobile navigation drawer if toggled
      const navMenu = document.querySelector(".nav");
      const navToggle = document.querySelector(".nav-toggle");
      if (navMenu && navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        if (navToggle) navToggle.classList.remove("is-open");
      }
    });
  });

  // Nav toggle logic
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-open");
    });
  }

  // Active section nav link updater
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function activeNavScrollHandler() {
    let index = sections.length;
    while (--index && window.scrollY + 150 < sections[index].offsetTop) {}
    
    navLinks.forEach((link) => link.classList.remove("active"));
    const activeLink = document.querySelector(`.nav-link[href="#${sections[index].id}"]`);
    if (activeLink) {
      activeLink.classList.add("active");
    }
  }

  window.addEventListener("scroll", activeNavScrollHandler);

  // --- 8. Contact Form simulated dispatch ---
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formStatus.textContent = "Dispatched Request...";
      formStatus.className = "form-status-msg";

      setTimeout(() => {
        const data = new FormData(contactForm);
        const name = (data.get("name") || "").toString().trim();

        if (!name) {
          formStatus.textContent = "Validation error: Input full name.";
          formStatus.className = "form-status-msg error";
          return;
        }

        formStatus.textContent = `Transmission locked! Thank you, ${name}. We'll connect shortly.`;
        formStatus.className = "form-status-msg success";
        contactForm.reset();

        setTimeout(() => {
          formStatus.textContent = "";
          formStatus.className = "form-status-msg";
        }, 5000);
      }, 1200);
    });
  }

  // Footer dynamic year
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  // Scroll to Top visibility
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  if (scrollToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add("visible");
      } else {
        scrollToTopBtn.classList.remove("visible");
      }
    });

    scrollToTopBtn.addEventListener("click", () => {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  // --- 9. GSAP Entry & Timeline Animations ---
  function triggerHeroAnimations() {
    if (typeof gsap === "undefined") {
      // Fallback: trigger passive visibility
      const animatedElements = document.querySelectorAll(".animate-in");
      animatedElements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Hero content stagger
    gsap.fromTo(
      ".hero-content .animate-in",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power4.out", stagger: 0.15 }
    );

    // Hero product card entry
    gsap.fromTo(
      ".hero-media .product-card",
      { opacity: 0, y: 60, rotateX: 10 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
    );

    // Header nav slide-down
    gsap.fromTo(
      ".site-header",
      { yPercent: -100 },
      { yPercent: 0, duration: 0.8, ease: "power3.out", delay: 0.6 }
    );

    // Generic animate-in triggers for sections on scroll
    gsap.utils.toArray("section .animate-in").forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Timeline Progress Bar Scroll Animation
    const timelineProgress = document.querySelector(".timeline-progress-fill");
    if (timelineProgress) {
      gsap.fromTo(
        timelineProgress,
        { height: "0%" },
        {
          height: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline-stepper",
            start: "top 30%",
            end: "bottom 70%",
            scrub: true
          }
        }
      );
    }
  }
});
