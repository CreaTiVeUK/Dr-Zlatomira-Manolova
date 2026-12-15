
export const en = {
    messages: {
        title: "Messages",
        conversation: "Clinic conversation",
        description: "Ask questions or share updates. Replies may take up to 24 hours on business days.",
        loading: "Loading...",
        empty: "No messages yet.",
        emptyDescription: "Write a message below to start the conversation.",
        noConversations: "No conversations.",
        selectConversation: "Select a conversation.",
        message: "Message",
        reply: "Reply",
        messagePlaceholder: "Write a message...",
        replyPlaceholder: "Write a reply...",
        send: "Send",
        sending: "Sending...",
        loadError: "Failed to load messages. Please reload the page to try again.",
        sendError: "Your message was not sent. Please try again."
    },
    emergency: "In an emergency, call 112",
    header: {
        utility: "Specialized pediatric care in Plovdiv",
        ageGroup: "Ages 0-18 years",
        title: "Dr. Zlatomira Manolova-Peneva",
        subtitle: "PEDIATRIC SPECIALIST",
        contact: {
            tel: "TEL",
            email: "EMAIL",
        },
        nav: {
            home: "HOME",
            services: "SERVICES",
            conditions: "CONDITIONS",
            resources: "RESOURCES",
            book: "BOOK NOW",
            contact: "CONTACT",
        },
        switchTitle: "Switch to Bulgarian",
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
    },
    footer: {
        title: "Manolova-Peneva Pediatrics",
        desc: "Providing expert and compassionate pediatric care for children of all ages. Based in Plovdiv.",
        links: "QUICK LINKS",
        location: "LOCATION",
        medicalCenter: "Dr. Zlatomira Manolova-Peneva - Paediatric Practice",
        addressMain: "A11, Zahari Zograf Neighbourhood, Trakiya, 4000 Plovdiv, Bulgaria",
        phone: "088 555 7110",
        hours: "OPENING HOURS",
        // Must match CLINIC_SCHEDULE in src/lib/clinic-hours.ts and the JSON-LD in layout.tsx.
        hoursDetails: {
            lines: ["Tue: 14:00 – 18:00", "Thu: 09:00 – 18:00", "Sat: 09:00 – 14:00"]
        },
        rights: "Dr. Zlatomira Manolova-Peneva. All rights reserved.",
        privacy: "Privacy Policy",
        terms: "Terms of Use"
    },
    home: {
        hero: {
            // The page's only H1 — keep "Plovdiv" in it (local SEO).
            title: "Children's doctor in Trakiya, Plovdiv",
            subtitle: "Dr. Zlatomira Manolova-Peneva - paediatrician and head of a children's hospital department. Check-ups for babies and children aged 0 to 18.",
            bookBtn: "Book an appointment",
            cards: {
                ratingSource: "on Superdoc",
                nzok: "We work with the NHIF (НЗОК)",
                nzokSub: "With a code 17 referral from your GP",
                location: "Trakiya, Plovdiv",
            },
        },
        // Rapid tests at the practice, from the owner's flyer (2026-12-15).
        tests: {
            eyebrow: "Tests at the practice",
            title: "Runny nose, cough, fever?",
            lead: "Rapid tests done at the practice, to support a quick diagnosis and a timely assessment by the doctor.",
            items: [
                { title: "Rapid combined 9-in-1 test", text: "For respiratory infections." },
                { title: "Rapid scarlet fever test", text: "When scarlet fever is suspected." },
            ],
            note: "The result is assessed together with the symptoms and the examination.",
            cta: "For information and appointments:",
        },
        trust: {
            // Superdoc figures, owner-confirmed 2026-12-15. Update both
            // dictionaries together when the profile's numbers change.
            rating: "5/5",
            reviewsCount: "32",
            reviewsLabel: "reviews on Superdoc",
            title: "What parents say",
            fromReviews: "from %s reviews",
            superdocCta: "Read all reviews on Superdoc",
            superdocTitle: "Patient reviews",
            superdocLink: "https://superdoc.bg/lekar/zlatomira-manolova",
            testimonials: [
                { text: "Wonderful attitude and professionalism! The examination proceeded with attention and ended with adequate advice.", author: "Verified Patient" },
                { text: "Great specialist! Dr. Manolova-Peneva answered all our questions in detail and gave us valuable advice with great warmth.", author: "Verified Patient" },
                { text: "A great professional! She always manages to approach my daughter so she doesn't experience unnecessary stress.", author: "Verified Patient" },
                { text: "Wonderful attitude, competence and professionalism! I am always calm when I turn to Dr. Manolova-Peneva.", author: "Verified Patient" },
                { text: "Great attitude and high professionalism! We are very grateful for the attention.", author: "Verified Patient" },
                { text: "Wonderful attitude. Competence and adequate treatment. I highly recommend her!", author: "Verified Patient" }
            ]
        },
        services: {
            title: "Clinical Experience",
            general: {
                title: "General Pediatrics",
                desc: "Expert management of acute childhood illnesses and routine health checks.",
                btn: "View service →"
            },
            newborn: {
                title: "Newborn Care",
                desc: "Specialized support for newborn health, feeding issues, and early development screening.",
                btn: "View service →"
            }
        },
        about: {
            badge: "HEAD OF DEPARTMENT • PEDIATRICIAN",
            name: "Dr. Zlatomira Manolova-Peneva",
            role: "Head of Second Pediatric Department, MHAT Pazardzhik",
            bio1: "Dr. Zlatomira Manolova-Peneva graduated from the Medical University of Plovdiv in 2018 and acquired a specialty in pediatrics in 2023. From the very start, she has believed that \"Pediatrics doesn't fit in textbooks, it is lived!\".",
            bio2: "Her professional path includes the Intensive Care Sector of the Second Pediatric Department at MHAT Pazardzhik and the Pediatric Clinic of UMHAT 'St. George' Plovdiv, where she gained invaluable experience in emergency and intensive pediatric care.",
            bio3: "In 2025, Dr. Manolova-Peneva won an open competitive appointment to become Head of the Second Pediatric Department at MHAT Pazardzhik. Her vision includes fully renovating the environment for young patients - an initiative that began with the transformation of the ward by young artists, to turn children's tears into smiles.",
            bio4: "She is a holder of the prestigious \"You are our future\" (2023) nomination from the Bulgarian Medical Association. Dr. Manolova-Peneva views medicine not just as a profession, but as a cause, driven by the belief that every child deserves not just treatment, but understanding and warmth.",
            qualifications: "QUALIFICATIONS & HONORS",
            qualList: ["• Member of the Bulgarian Medical Association and the Bulgarian Paediatric Association", "• 'You are our future 2023' nomination (BMA)", "• Participation in national congresses and seminars in the specialty", "• ALS (Advanced Life Support) course", "• Certificate - Fundamentals of Ultrasound Diagnostics, Level I", "• Certificate - Abdominal Ultrasound Diagnostics, Level II"],
            specialties: "EXPERTISE",
            specList: ["• Experience in paediatric intensive care and emergency conditions in children", "• Diagnosis and treatment of acute upper and lower respiratory tract illnesses", "• Preventive check-ups and monitoring of physical and neuro-psychological development"],
            // Shown as credentials in the home-page About section. МБАЛ Пазарджик
            // appears only here, as her role — never as a place to visit.
            credentials: [
                { title: "Heads a children's hospital department", text: "Head of the Second Paediatric Department, MHAT Pazardzhik" },
                { title: "“You are our future” nomination", text: "Bulgarian Medical Association, 2023" },
            ],
            bioBtn: "Read Full Interview",
            imageAlt: "Dr. Manolova-Peneva with patient"
        },
        heroImageAlt: "The practice waiting room - tree wall, bench and children's artwork",
    },
    // Shared by every call/book button: header, sticky bar, hero, prompts, footer.
    practice: {
        call: "Call",
        callLong: "Call us",
        callWithNumber: "Call: 088 555 7110",
        book: "Book",
        bookLong: "Book an appointment",
        hoursLabel: "Opening hours",
        // Hand-mirrored from CLINIC_SCHEDULE (src/lib/clinic-hours.ts).
        hoursShort: "Tue 14–18 · Thu 9–18 · Sat 9–14",
        otherDays: "Other days - please call.",
        nzokShort: "We work with the NHIF (НЗОК)",
        nzokNote: "We work with the NHIF (НЗОК) - bring a code 17 referral from your GP.",
        addressLabel: "Address",
        directions: "Get directions",
        newTab: "opens in a new tab",
        promptTitle: "Have a question, or want an appointment?",
        promptText: "Call us or book online, whichever is easier for you.",
        quickActions: "Quick actions",
    },
    bookPage: {
        metaTitle: "Book an appointment",
        metaDescription: "Book a visit with Dr. Zlatomira Manolova-Peneva, paediatrician in Trakiya, Plovdiv: call 088 555 7110 or book online on Superdoc.",
        eyebrow: "Book an appointment",
        title: "Book a visit with Dr. Manolova-Peneva",
        subtitle: "Choose whichever way is easier for you.",
        callTitle: "Call us",
        callSick: "If your child is unwell, call us and we'll tell you what to do next.",
        superdocTitle: "Book on Superdoc",
        superdocBtn: "Open Superdoc",
        superdocNote: "Quick online booking, no sign-up needed here.",
        infoTitle: "Before your visit",
        nzokLabel: "NHIF (НЗОК)",
        priceLabel: "Visit without a referral",
        priceLines: ["First visit: €35", "Follow-up visit (same issue): €20"],
    },
    // "Prices & NHIF" accordion: home page, /book and /contact.
    faq: {
        title: "Prices & NHIF (НЗОК)",
        subtitle: "Quick answers to what parents ask most before a visit.",
        nzokQ: "Do you work with the NHIF (НЗОК)?",
        priceQ: "How much is a visit without a referral?",
        priceA: "A first visit costs €35. A follow-up visit for the same issue costs €20.",
        sameDayQ: "Can I come in the same day with a sick child?",
        // TODO(owner): confirm the same-day policy. This is the suggested answer.
        sameDayA: "Call us - whenever possible, we'll see you the same day.",
        bringQ: "What should I bring?",
        bringA: "Your child's health booklet / immunisation passport, a referral (for an NHIF visit), and any previous test results.",
        daysQ: "Which days are you open?",
        daysA: "Tuesday 14:00–18:00, Thursday 09:00–18:00 and Saturday 09:00–14:00. On other days, please call.",
    },
    booking: {
        title: "Online Booking",
        subtitle: "Book your consultation with Dr. Manolova-Peneva in a few easy steps.",
        step1: "1. Select Service",
        step2: "2. Select Date",
        step3: "3. Available Slots",
        services: {
            visit: "Consultation"
        },
        followUpNote: "35 € for a visit about a new issue. If you're returning for the same issue, a 20 € follow-up rate may apply, confirmed at the visit.",
        confirm: {
            title: "Confirm Booking",
            text: "Confirm %s for %s?", // Keep placeholders generally adaptable
            btn: "CONFIRM APPOINTMENT",
            loading: "BOOKING..."
        },
        taken: "TAKEN",
        closedDay: "No consultations on this day. Consultation days: Tuesday, Thursday and Saturday.",
        success: "Booking Successful!",
        error: "Booking failed.",
        loginRequired: "Please log in to book an appointment."
    },
    contact: {
        title: "Book an Appointment",
        subtitle: "Contact Dr. Manolova-Peneva for expert pediatric care and clinical diagnostics.",
        clinics: "Location",
        medicalCenter: "Dr. Zlatomira Manolova-Peneva - Paediatric Practice",
        addressMain: "A11, Zahari Zograf Neighbourhood, Trakiya, 4000 Plovdiv, Bulgaria",
        tel: "Tel",
        email: "Email"
    },
    servicesPage: {
        title: "Our Pediatric Services",
        subtitle: "Children's health care at every stage – from the earliest age to adolescence.",
        general: {
            title: "Emergency & General Pediatrics",
            desc: "Drawing on her intensive care experience, Dr. Manolova-Peneva provides competent assessment for acute conditions as well as precise preventative care.",
            list: [
                "• Emergency condition & fever assessment",
                "• Treatment of respiratory infections",
                "• Routine check-ups",
                "• Consultations for frequent illnesses"
            ],
            btn: "Book this appointment"
        },
    },
    conditions: {
        title: "Treated Conditions",
        subtitle: "Dr. Manolova-Peneva provides expert assessment and management of a wide range of pediatric conditions - from common childhood illnesses to complex chronic diseases.",
        respiratory: { title: "Respiratory", list: ["• Wheezing", "• Chronic Cough", "• Chest Infections"] },
        gastro: { title: "Gastrointestinal", list: ["• Reflux & Vomiting", "• Abdominal Pain", "• Constipation"] },
        neonatal: { title: "Neonatal", list: ["• Colic", "• Breastfeeding and feeding support", "• Regurgitation and gastro-oesophageal reflux", "• Insufficient weight gain", "• Weaning and introducing solid foods", "• Jaundice monitoring", "• Umbilical stump care", "• Skin changes and rashes", "• Sleep disturbances and prolonged crying", "• Changes in stools (constipation or diarrhoea)"] },
        general: { title: "Acute Conditions", list: ["• High Fever", "• Acute Viral Infections", "• Respiratory Distress"] }
    },
    resources: {
        title: "Knowledge Base",
        subtitle: "Expert medical insights and practical advice for parents, prepared by Dr. Manolova-Peneva.",
        readArticle: "READ ARTICLE →",
        faq: {
            title: "FREQUENTLY ASKED QUESTIONS",
            items: [
                { q: "How do I book an urgent appointment?", a: "Call the practice on 088 555 7110 - if your child is unwell, we'll tell you what to do next. You can also book online through Superdoc." },
                { q: "Do you work with private health insurance?", a: "We issue an invoice for the consultation, which you can submit to your health insurer for reimbursement." },
                { q: "Do you offer video consultations?", a: "No. For follow-up questions after a visit, registered patients can message Dr. Manolova-Peneva through the secure messages in their account on this site." },
                { q: "What age range do you accept?", a: "Dr. Manolova-Peneva sees children from age 0 to 18 - from newborns through to teenagers." },
                { q: "How do I prepare my child for their first appointment?", a: "Please bring your child's medical records and a form of ID. For infants, a favourite toy can help keep them calm." },
                { q: "What should I do if my baby under 3 months has a fever?", a: "Any temperature above 38°C in a baby under 3 months requires immediate medical assessment. Call the clinic directly or contact emergency services (112)." },
                { q: "Do you provide vaccinations on the national immunisation schedule?", a: "Vaccinations are administered by the child's general practitioner (GP). I can advise and give guidance on immunisations, but I do not carry out the vaccination itself." },
                { q: "Is parking available near the clinic?", a: "The clinic is located in Zh.K. Trakiya, with ample parking near address A11, Zahari Zograf neighbourhood." }
            ]
        },
        cta: {
            title: "Need advice?",
            text: "Send a direct inquiry to Dr. Manolova-Peneva.",
            btn: "CONTACT US"
        },
        // Leaving article content static/mixed as they are links to external BG media mostly.
        // Titles could be translated but links are to BG sites.
        // I will translate titles to EN for the EN version.
        articles: [
            {
                title: "Pediatrics doesn't fit in textbooks, it is lived",
                category: "INTERVIEW • 2025",
                excerpt: "Deep philosophical and practical interview for 'Pediatrics Plus' magazine regarding the calling and challenges in modern child care.",
                link: "https://pediatria-bg.eu/д-р-златомира-манолова-пенева-педиа/"
            },
            {
                title: "Humanity and art in pediatrics",
                category: "INITIATIVE • 2024",
                excerpt: "Report on the project to transform the children's ward in Pazardzhik with the participation of local students and public figures.",
                link: "https://darik.bg/osmoklasnici-preobraziha-steni-vav-vtoro-detsko-otdelenie-na-mbal-pazardzik"
            },
            {
                title: "The biggest motivation is the children",
                category: "VISION • 2024",
                excerpt: "Dr. Manolova-Peneva on her ambitions to completely renovate the look of pediatric care and the role of modern diagnostics.",
                link: "https://pa1-media.bg/%D0%B4-%D1%80-%D0%B7%D0%BB%D0%B0%D1%82%D0%BE%D0%BC%D0%B8%D1%80%D0%B0-%D0%BC%D0%B0%D0%BD%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0-%D0%BD%D0%B0%D1%87%D0%B0%D0%BB%D0%BD%D0%B8%D0%BA-%D0%BD%D0%B0-%D0%B2%D1%82%D0%BE/"
            },
            {
                title: "Appointment as Head of Second Department",
                category: "CAREER • 2023",
                excerpt: "Official announcement of taking the leadership post in one of the busiest pediatric departments in the country.",
                link: "https://www.mbal-pz.com/home/685-%D0%B4-%D1%80-%D0%B7-%D0%BC%D0%B0%D0%BD%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0-%D0%B4%D0%B5%D1%86%D0%B0%D1%82%D0%B0-%D0%B8%D0%BC%D0%B0%D1%82-%D1%81%D0%BF%D0%B5%D1%86%D0%B8%D1%84%D0%B8%D1%87%D0%B5%D0%BD-%D0%B7%D0%B0%D1%80%D1%8F%D0%B4-%D0%BA%D0%BE%D0%B9%D1%82%D0%BE-%D0%BC%D0%B5-%D0%BC%D0%BE%D1%82%D0%B2%D0%B8%D1%80%D0%B0-%D0%B4%D0%B0-%D1%81%D1%8A%D0%BC-%D0%B4%D0%B5%D1%82%D1%81%D0%BA%D0%B8-%D0%BB%D0%B5%D0%BA%D0%B0%D1%80"
            },
            {
                title: "Nomination 'You are our future'",
                category: "RECOGNITION • 2023",
                excerpt: "Prestigious distinction from the Bulgarian Medical Association for contribution to the future of medicine in Bulgaria.",
                link: "https://www.mbal-pz.com/home/658-%D0%B4-%D1%80-%D0%B4%D0%B8%D0%BC%D0%B8%D1%82%D1%8A%D1%80-%D0%BC%D0%B8%D1%82%D1%80%D0%B5%D0%B2-%D0%B8-%D0%B4-%D1%80-%D0%B7%D0%BB%D0%B0%D1%82%D0%BE%D0%BC%D0%B8%D1%80%D0%B0-%D0%BC%D0%B0%D0%BD%D0%BE%D0%BB%D0%BE%D0%B2%D0%B0-%D0%B1%D1%8F%D1%85%D0%B0-%D0%BD%D0%B0%D0%B3%D1%80%D0%B0%D0%B4%D0%B5%D0%BD%D0%B8-%D0%BE%D1%82-%D1%80%D0%BA-%D0%BD%D0%B0-%D0%B1%D0%BB%D1%81"
            }
        ]
    },
    auth: {
        login: {
            title: "Login",
            email: "EMAIL ADDRESS",
            password: "PASSWORD",
            btn: "Login",
            submitting: "Signing in…",
            or: "or",
            continueWith: "Continue with",
            noAccount: "Don't have an account?",
            registerLink: "Sign up",
            forgotPassword: "Forgot password?",
            errors: {
                credentialsSignin: "Invalid email or password.",
                accountNotLinked: "This email already has a password-protected account. Please sign in with your email and password instead.",
                accessDenied: "Sign-in was cancelled or declined. Please try again, or use email and password.",
                oauthCallbackError: "Sign-in failed. Please try again or use email/password.",
                emailNotVerified: "Please verify your email before signing in.",
                accountLocked: "Account locked due to multiple failed attempts.",
                totpRequired: "Enter the 6-digit code from your authenticator app.",
                totpInvalid: "Invalid authentication code. Try again.",
                rateLimited: "Too many sign-in attempts. Please wait a minute and try again.",
                unexpected: "An error occurred during login.",
                generic: "Sign-in failed. Please try again.",
            },
        },
        register: {
            namePlaceholder: "John Doe",
            passwordHelp: "At least 12 characters. Use a long, unpredictable password.",
            error: "Registration failed. Please check your details and try again.",
            rateLimit: "Too many attempts. Please wait and try again.",
            title: "Registration",
            name: "FULL NAME",
            email: "EMAIL ADDRESS",
            phone: "PHONE (OPTIONAL)",
            password: "PASSWORD",
            btn: "Create Account",
            hasAccount: "Already have an account?",
            loginLink: "Login here",
            loading: "Registering..."
        },
        forgotPassword: {
            title: "Reset your password",
            subtitle: "Enter your registered email and we'll send you a secure reset link.",
            email: "EMAIL ADDRESS",
            btn: "Send reset link",
            sending: "Sending…",
            successTitle: "Check your email",
            successMessage: "If an account with that address exists, a password reset link has been sent. It expires in 1 hour.",
            backToLogin: "Back to login",
        },
        resetPassword: {
            title: "Set a new password",
            subtitle: "Choose a strong password for your account.",
            password: "NEW PASSWORD",
            confirmPassword: "CONFIRM NEW PASSWORD",
            btn: "Set new password",
            saving: "Saving…",
            successTitle: "Password updated",
            successMessage: "Your password has been changed. You can now sign in with your new password.",
            signIn: "Sign in",
            errorInvalid: "This reset link is invalid or has expired. Please request a new one.",
            errorMismatch: "Passwords do not match.",
            errorWeak: "Password must be at least 8 characters and include an uppercase letter, a number, and a special character.",
            requestNew: "Request a new link",
        }
    },
    myAppointments: {
        title: "My Appointments",
        empthy: "You have no upcoming appointments.",
        confirmed: "CONFIRMED",
        cancelled: "CANCELLED",
        download: "CALENDAR",
        cancel: "CANCEL",
        cancelConfirm: "Are you sure you want to cancel this appointment?",
        cancelSuccess: "Appointment cancelled successfully.",
        cancelError: "Cancellation failed.",
        cancelRestriction: "Appointments can only be cancelled at least 24 hours in advance.",
        upcoming: "Upcoming Sessions",
        past: "Past Consultations",
        loginRequired: "Please log in to view your appointments."
    },
    admin: {
        loading: "Loading dashboard...",
        welcome: "Welcome back, %s",
        welcomeSub: "Here's what's happening with your clinic today.",
        searchPlaceholder: "Search patients, appointments...",
        notifications: "Notifications",
        noNotifications: "No notifications",
        markAsRead: "Mark as read",
        metrics: {
            appointments: "Appointments",
            totalPatients: "Total Patients",
            admittedPatients: "Admitted Patients",
            pending: "Pending",
            trendSuffix: "than last month"
        },
        patientList: {
            title: "Patient List",
            resetFilter: "Reset Filter (%s)",
            colName: "Name",
            colDate: "Date",
            colType: "Type",
            colStatus: "Status",
            noPatients: "No patients found"
        },
        upcomingQueue: {
            title: "Upcoming Queue",
            noUpcoming: "No upcoming appointments",
            viewDetails: "View Details",
            defaultReason: "General Checkup"
        },
        charts: {
            aptTypes: "Appointment Types",
            monthlyVisits: "Monthly Patient Visits",
            noData: "No data"
        },
        sessions: {
            title: "Patient Session Recording",
            subtitle: "Record and summarize consultation highlights",
            start: "Start Session Recording",
            stop: "Stop Recording",
            recording: "Recording",
            ready: "Recording ready",
            summarize: "Summarize with AI",
            uploading: "Uploading...",
            processing: "Crafting Session Summary...",
            processingSub: "This usually takes 10-20 seconds",
            success: "Summary Generated!",
            successSub: "The session summary has been added to medical documents.",
            error: "Something went wrong",
            tryAgain: "Try Again",
            summaryTitle: "Session Summary",
            viewTranscription: "View Full Transcription"
        },
        usersPage: {
            eyebrow: "Patient records",
            title: "Patient management",
            subtitle: "Review patient accounts, open detailed profiles, and jump straight into session recording when needed.",
            emptyTitle: "No patients found",
            emptyDescription: "New patient registrations will appear here.",
            columns: {
                patient: "Patient",
                joined: "Joined",
                children: "Children",
                documents: "Documents",
                actions: "Actions",
            },
            noName: "No name",
            recordSession: "Record session",
            session: "Session",
            viewProfile: "View profile",
            exportCsv: "Export CSV",
        },
        sessionLogsPage: {
            unavailableTitle: "Session logs are temporarily unavailable.",
            unavailableDescription: "The production database has not been migrated to the latest schema yet.",
            eyebrow: "Session logs",
            title: "Session logs & feedback",
            subtitle: "Review AI summaries, revisit uploaded recordings, and jump directly into the relevant patient profile.",
            filterLabel: "Filter patients",
            newSession: "New session",
            emptyTitle: "No sessions match your criteria",
            emptyDescription: "Try adjusting the filter or start a new recording from a patient profile.",
            unknownPatient: "Unknown patient",
            recorded: "Recorded",
            addDoc: "Add doc",
            profile: "Profile",
            aiSummary: "AI session summary",
            noSummary: "No summary available.",
            latestPatientNote: "Latest patient note",
            noVisitNotes: "No notes provided for this visit.",
            fromVisitOn: "From visit on",
            noRecentNotes: "No recent appointment notes found for this patient.",
            fullTranscription: "View full transcription",
            transcription: "Transcription",
            allPatients: "All patients",
        },
        userDetailPage: {
            notFoundTitle: "Patient not found",
            notFoundDescription: "The requested patient record could not be located.",
            backToUsers: "Back to users",
            noPhone: "No phone number",
            children: "Children",
            childrenUnavailableTitle: "Children unavailable",
            childrenUnavailableDescription: "Child records will appear here after the latest database migration is applied.",
            noChildrenTitle: "No children listed",
            noChildrenDescription: "This patient account does not have child profiles yet.",
            medicalDocuments: "Medical documents",
            documentsUnavailableTitle: "Medical documents are temporarily unavailable.",
            documentsUnavailableDescription: "Apply the latest production database migration to restore documents and AI session logs.",
            uploadNewDocument: "Upload new document",
            existingFiles: "Existing files",
            documentsUnavailableEmptyTitle: "Documents unavailable",
            documentsUnavailableEmptyDescription: "Document storage is not available in this environment yet.",
            noDocumentsTitle: "No documents yet",
            noDocumentsDescription: "Upload reports or use session recording to generate new entries.",
            unknownSize: "Unknown size",
            download: "Download",
            delete: "Delete",
            deleteConfirm: "Permanently delete this document?",
            sessionSummary: "Session summary",
            viewFullTranscription: "View full transcription",
        },
        sidebar: {
            dashboard: "Dashboard",
            appointments: "Appointments",
            patientRecord: "Patient Records",
            sessions: "Sessions",
            messages: "Messages",
            auditLogs: "Audit Logs",
            security: "Security",
            reports: "Reports",
            analytics: "Analytics",
            settings: "Settings",
            logout: "Logout",
            roleAdmin: "Admin"
        },
        analyticsPage: {
            eyebrow: "Clinic analytics",
            title: "Analytics",
            subtitle: "Visit trends, revenue, and patient growth over the last 12 months.",
            unknownPatient: "Unknown patient",
            kpi: {
                totalPatients: "Total patients",
                newLast30: "New patients (30d)",
                completedThisMonth: "Completed this month",
                cancellationRate: "Cancellation rate",
                avgPerPatient: "Avg visits per patient",
                revenue12m: "Revenue (12m)",
            },
            charts: {
                monthlyTitle: "Visits & revenue - last 12 months",
                visits: "Visits",
                revenue: "Revenue",
                dowTitle: "Visits by day of week",
            },
            topPatients: {
                title: "Most frequent patients",
                subtitle: "Top 10 by visit count in the last 12 months.",
                empty: "No appointment data yet.",
                columns: {
                    patient: "Patient",
                    visits: "Visits",
                },
            },
        },
        securityPage: {
            eyebrow: "Account security",
            title: "Security",
            subtitle: "Protect your admin account with two-factor authentication.",
            twoFactor: {
                heading: "Two-factor authentication",
                description: "Require a 6-digit code from an authenticator app at every sign-in.",
                enabled: "Enabled",
                disabled: "Disabled",
            },
        },
        auditLogsPage: {
            eyebrow: "Security & compliance",
            title: "Audit log",
            subtitle: "Every administrative and privileged action is recorded here for review.",
            filterAction: "Filter by action",
            filterUser: "Filter by user",
            filterAll: "All",
            filterReset: "Reset filters",
            columns: {
                timestamp: "Timestamp",
                user: "User",
                action: "Action",
                details: "Details",
                ip: "IP",
            },
            noUser: "System",
            emptyTitle: "No audit entries match your filters",
            emptyDescription: "Adjust the filters above or clear them to see the full log.",
            previous: "Previous",
            next: "Next",
            pageInfo: "Page %s",
        },
        data: {
            statuses: {
                BOOKED: "Booked",
                CANCELLED: "Cancelled",
                PAID: "Paid",
                Upcoming: "Upcoming",
                Past: "Past",
                Pending: "Pending"
            },
            aptTypes: {
                followup: "Follow up",
                firstvisit: "First visit",
                emergency: "Emergency"
            },
            unknown: "Unknown",
            months: {
                Jan: "Jan",
                Feb: "Feb",
                Mar: "Mar",
                Apr: "Apr",
                May: "May",
                Jun: "Jun",
                Jul: "Jul",
                Aug: "Aug",
                Sep: "Sep",
                Oct: "Oct",
                Nov: "Nov",
                Dec: "Dec"
            }
        }
    },
    userMenu: {
        login: "LOGIN",
        dashboard: "DASHBOARD",
        appointments: "APPOINTMENTS",
        messages: "MESSAGES",
        profile: "PROFILE",
        logout: "LOGOUT"
    },
    successPage: {
        title: "Booking Successful!",
        message: "Thank you for your booking. You will receive a confirmation email shortly.",
        viewAppointments: "View Appointments",
        home: "Home"
    },
    cookies: {
        title: "We respect your privacy",
        desc: "We use cookies for traffic analytics and to improve the site. You can decline.",
        learnMore: "Learn More",
        accept: "Accept Cookies",
        reject: "Decline"
    },
    loading: {
        label: "Loading…",
    },
    theme: {
        toggle: "Toggle theme",
    }
};

export type Dictionary = typeof en;
