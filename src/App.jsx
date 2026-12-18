import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Trophy,
  Calendar,
  Users,
  Shield,
  Lock,
  Unlock,
  Edit3,
  Check,
  X,
  Share2,
  Download,
  Upload,
  AlertTriangle,
  Clock,
  Filter,
  Image as ImageIcon,
  RotateCcw,
  LogOut,
  CheckCircle2,
  Cloud,
  Plus,
  Trash2,
  Award,
  Star,
  GitBranch,
  MessageSquareShare,
  RefreshCw,
} from "lucide-react";

const FIREBASE_DB_URL =
  "https://innovo-league-v2-default-rtdb.europe-west1.firebasedatabase.app";

const POSTER_BG_URL =
  "https://raw.githubusercontent.com/ogouda27-pixel/innovo-school-league/main/poster.jpg";

const INITIAL_ADMIN = {
  email: "admin@innovo.edu.eg",
  password: "Innovo@2026",
};

const INITIAL_FOOTBALL_TEAMS = [
  {
    id: "T1",
    group: "A",
    name: "Team 1",
    color: "#1d4ed8",
    logo: "",
    captain: "بلال وائل طه",
    players: [
      "محمد خالد رمضان حسن",
      "بلال وائل طه (C)",
      "أحمد محمد إسماعيل محمد",
      "يوسف محمد علي",
      "سيف الله سيد حسن محمد علي",
    ],
  },
  {
    id: "T3",
    group: "A",
    name: "Team 3",
    color: "#b45309",
    logo: "",
    captain: "محمد محمد ناجي أبو السعود",
    players: [
      "إياد سامح يسري عبد المطلب",
      "أدهم محمد عبد الرحيم",
      "محمد محمد ناجي أبو السعود (C)",
      "فادي جرجس",
      "خالد أحمد محمود مسعود",
    ],
  },
  {
    id: "T5",
    group: "A",
    name: "Team 5",
    color: "#047857",
    logo: "",
    captain: "إياد محمد جلال أحمد",
    players: [
      "محمد أحمد محمد قرني",
      "ياسين وليد عبد الجواد",
      "يس إيهاب عبد الواحد عبد القادر",
      "إياد محمد جلال أحمد (C)",
    ],
  },
  {
    id: "T7",
    group: "A",
    name: "Team 7",
    color: "#6d28d9",
    logo: "",
    captain: "أحمد عبد الوهاب إبراهيم",
    players: [
      "محمد أحمد محمد علي",
      "أحمد عبد الوهاب إبراهيم (C)",
      "محمد صلاح محمد محمود",
      "أدهم صبحي إبراهيم الدسوقي",
      "أدهم عزت علي",
    ],
  },
  {
    id: "T2",
    group: "B",
    name: "Team 2",
    color: "#7c3aed",
    logo: "",
    captain: "محمد مصطفى بدر الدين محمد",
    players: [
      "آدم عماد عبد الستار",
      "محمد السيد فرغلي السيد",
      "ياسين وليد إبراهيم",
      "محمد مصطفى بدر الدين محمد (C)",
      "كريم هشام عبد الوهاب حمص",
    ],
  },
  {
    id: "T4",
    group: "B",
    name: "Team 4",
    color: "#be185d",
    logo: "",
    captain: "مارك ملاك إدوار عزيز",
    players: [
      "أحمد محمد أحمد عبد التواب",
      "آدم إبراهيم أبو بكر ياسين",
      "مصطفى إبراهيم محمد أبو كاشف",
      "عبد الرحمن عزت عودة متولي",
      "مارك ملاك إدوار عزيز (C)",
    ],
  },
  {
    id: "T6",
    group: "B",
    name: "Team 6",
    color: "#b91c1c",
    logo: "",
    captain: "أحمد جمعة سيد أمين",
    players: [
      "محمد أحمد محمد برعي",
      "أحمد جمعة سيد أمين (C)",
      "مهند أحمد عبد الحميد عبد الحميد",
      "ياسين محمد أحمد علي",
      "خالد محمد أحمد حسين",
    ],
  },
  {
    id: "T8",
    group: "B",
    name: "Team 8",
    color: "#1e40af",
    logo: "",
    captain: "عبد الله حسين هاشم",
    players: [
      "د. ريمون أرمنيوس",
      "م. عبد الرحمن سعد",
      "م. كرلس شوقي",
      "ك. عمر عبد الرحمن",
      "عبد الله حسين هاشم (C)",
    ],
  },
];

const INITIAL_FOOTBALL_MATCHES = [
  { id: 1, stage: "Group A - الجولة 1", group: "A", date: "الخميس 26 نوفمبر 2026", time: "10:30 - 10:55 ص", homeId: "T1", awayId: "T3", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 2, stage: "Group A - الجولة 1", group: "A", date: "الأحد 29 نوفمبر 2026", time: "10:30 - 10:55 ص", homeId: "T5", awayId: "T7", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 3, stage: "Group B - الجولة 1", group: "B", date: "الثلاثاء 1 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T2", awayId: "T4", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 4, stage: "Group B - الجولة 1", group: "B", date: "الخميس 3 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T6", awayId: "T8", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 5, stage: "Group A - الجولة 2", group: "A", date: "الأحد 6 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T1", awayId: "T5", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 6, stage: "Group A - الجولة 2", group: "A", date: "الثلاثاء 8 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T3", awayId: "T7", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 7, stage: "Group B - الجولة 2", group: "B", date: "الخميس 10 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T2", awayId: "T6", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 8, stage: "Group B - الجولة 2", group: "B", date: "الأحد 13 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T4", awayId: "T8", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 9, stage: "Group A - الجولة 3", group: "A", date: "الثلاثاء 15 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T1", awayId: "T7", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 10, stage: "Group A - الجولة 3", group: "A", date: "الخميس 17 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T3", awayId: "T5", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 11, stage: "Group B - الجولة 3", group: "B", date: "الأحد 20 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T2", awayId: "T8", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 12, stage: "Group B - الجولة 3", group: "B", date: "الثلاثاء 22 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "T4", awayId: "T6", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 13, stage: "نصف النهائي 1", group: "KO", date: "الخميس 24 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "أول المجموعة A", awayLabel: "ثاني المجموعة B", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 14, stage: "نصف النهائي 2", group: "KO", date: "الأحد 27 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "أول المجموعة B", awayLabel: "ثاني المجموعة A", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 15, stage: "تحديد المركز الثالث", group: "KO", date: "الثلاثاء 29 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "خاسر نصف النهائي 1", awayLabel: "خاسر نصف النهائي 2", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
  { id: 16, stage: "المباراة النهائية", group: "KO", date: "الخميس 31 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "فائز نصف النهائي 1", awayLabel: "فائز نصف النهائي 2", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "" },
];

const INITIAL_HANDBALL_TEAMS = [
  {
    id: "H1",
    group: "MAIN",
    name: "الفريق الأول",
    color: "#1d4ed8",
    logo: "",
    captain: "جنى جمال محروس",
    players: [
      "جنى جمال محروس",
      "سجود محسن فوزي",
      "علياء علاء علي",
      "رودينا ايمن خيري",
      "ملك حسين حبشي",
    ],
  },
  {
    id: "H2",
    group: "MAIN",
    name: "الفريق الثاني",
    color: "#be185d",
    logo: "",
    captain: "ريتاج هاني رمضان",
    players: [
      "ريتاج هاني رمضان",
      "رنا خالد ابراهيم",
      "مي احمد محمد",
      "نور هاني ممدوح",
      "رحمة محمد السيد",
    ],
  },
  {
    id: "H3",
    group: "MAIN",
    name: "الفريق الثالث",
    color: "#047857",
    logo: "",
    captain: "رنا عبد الهادي نبيه",
    players: [
      "رنا عبد الهادي نبيه",
      "جنى ياسر حسن",
      "انجي رضا عطيه",
      "جنات هاني ممدوح",
      "فاطمة محمد أحمد",
    ],
  },
  {
    id: "H4",
    group: "MAIN",
    name: "الفريق الرابع",
    color: "#b45309",
    logo: "",
    captain: "هنا محمد احمد",
    players: [
      "هنا محمد احمد",
      "اسماء توبه محمد",
      "سما محمد عبد المنعم",
      "جنى سعيد محمد",
      "ريتاج حسين عبد الفتاح",
    ],
  },
];

const INITIAL_HANDBALL_MATCHES = [
  { id: 1, stage: "الجولة الأولى - الدور التمهيدي", group: "MAIN", date: "الاثنين 30 نوفمبر 2026", time: "10:30 - 10:55 ص", homeId: "H1", awayId: "H2", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "ضربة البداية • شوطان × 10 دقائق + 5 دقائق استراحة" },
  { id: 2, stage: "الجولة الأولى - الدور التمهيدي", group: "MAIN", date: "الأربعاء 2 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "H3", awayId: "H4", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "استكمال الجولة الأولى" },
  { id: 3, stage: "الجولة الثانية - الدور التمهيدي", group: "MAIN", date: "الاثنين 7 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "H1", awayId: "H3", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "الجولة الثانية" },
  { id: 4, stage: "الجولة الثانية - الدور التمهيدي", group: "MAIN", date: "الأربعاء 9 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "H2", awayId: "H4", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "الجولة الثانية" },
  { id: 5, stage: "الجولة الثالثة - الدور التمهيدي", group: "MAIN", date: "الاثنين 14 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "H1", awayId: "H4", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "الجولة الثالثة" },
  { id: 6, stage: "الجولة الثالثة - الدور التمهيدي", group: "MAIN", date: "الأربعاء 16 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: "H2", awayId: "H3", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "ختام الدور التمهيدي وتحديد المراكز" },
  { id: 7, stage: "مباراة تحديد المركزين الثالث والرابع", group: "KO", date: "الاثنين 28 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "ثالث الترتيب", awayLabel: "رابع الترتيب", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "في حال التعادل: رميات ترجيح (7 أمتار - 3 رميات ثم رمية برمية)" },
  { id: 8, stage: "المباراة النهائية", group: "KO", date: "الخميس 31 ديسمبر 2026", time: "10:30 - 10:55 ص", homeId: null, awayId: null, homeLabel: "أول الترتيب", awayLabel: "ثاني الترتيب", homeScore: null, awayScore: null, status: "upcoming", homeYellow: 0, awayYellow: 0, homeRed: 0, awayRed: 0, scorers: [], motmPoster: "", note: "نهائي البطولة • في حال التعادل: رميات ترجيح (7 أمتار)" },
];

const DEFAULT_LEAGUES_DATA = {
  football: {
    teams: INITIAL_FOOTBALL_TEAMS,
    matches: INITIAL_FOOTBALL_MATCHES,
    leagueLogo: "",
  },
  handball: {
    teams: INITIAL_HANDBALL_TEAMS,
    matches: INITIAL_HANDBALL_MATCHES,
    leagueLogo: "",
  },
};

const cleanPlayerName = (name = "") => name.replace(/\s*\(C\)\s*$/i, "").trim();

const isCloudConfigured = () =>
  FIREBASE_DB_URL && !FIREBASE_DB_URL.includes("YOUR-PROJECT-ID");

const toArraySafe = (val) => {
  if (Array.isArray(val)) return val.filter(Boolean);
  if (val && typeof val === "object") return Object.values(val).filter(Boolean);
  return [];
};

const normalizeMatchItem = (m) => ({
  ...m,
  scorers: toArraySafe(m?.scorers),
  motmPoster: typeof m?.motmPoster === "string" ? m.motmPoster : "",
});

const normalizeSportBundle = (raw, fallback) => {
  const rawTeams = toArraySafe(raw?.teams);
  const rawMatches = toArraySafe(raw?.matches);
  return {
    teams: rawTeams.length > 0 ? rawTeams : fallback.teams,
    matches:
      rawMatches.length > 0
        ? rawMatches.map(normalizeMatchItem)
        : fallback.matches,
    leagueLogo:
      typeof raw?.leagueLogo === "string" ? raw.leagueLogo : fallback.leagueLogo,
  };
};

const parseCloudPayload = (data, fallbackLeagues) => {
  const root = data?.leagueData || data;
  if (!root || typeof root !== "object") return fallbackLeagues;

  const fbRaw = root.leagues?.football || {
    teams: root.teams,
    matches: root.matches,
    leagueLogo: root.leagueLogo,
  };
  const hbRaw = root.leagues?.handball || fallbackLeagues.handball;

  return {
    football: normalizeSportBundle(fbRaw, fallbackLeagues.football),
    handball: normalizeSportBundle(hbRaw, fallbackLeagues.handball),
  };
};

const loadInitialLeagues = () => {
  try {
    const savedUnified = localStorage.getItem("innovo_2026_unified_leagues");
    if (savedUnified) {
      const parsed = JSON.parse(savedUnified);
      return {
        football: normalizeSportBundle(
          parsed.football,
          DEFAULT_LEAGUES_DATA.football
        ),
        handball: normalizeSportBundle(
          parsed.handball,
          DEFAULT_LEAGUES_DATA.handball
        ),
      };
    }
  } catch {}

  try {
    const legacyTeams = localStorage.getItem("innovo_2026_teams");
    const legacyMatches = localStorage.getItem("innovo_2026_matches");
    const legacyLogo = localStorage.getItem("innovo_2026_logo");
    return {
      football: {
        teams: legacyTeams ? toArraySafe(JSON.parse(legacyTeams)) : INITIAL_FOOTBALL_TEAMS,
        matches: legacyMatches
          ? toArraySafe(JSON.parse(legacyMatches)).map(normalizeMatchItem)
          : INITIAL_FOOTBALL_MATCHES,
        leagueLogo: typeof legacyLogo === "string" ? legacyLogo : "",
      },
      handball: DEFAULT_LEAGUES_DATA.handball,
    };
  } catch {
    return DEFAULT_LEAGUES_DATA;
  }
};

export default function App() {
  const [activeSport, setActiveSport] = useState("football");
  const [leaguesData, setLeaguesData] = useState(loadInitialLeagues);

  const [adminCreds, setAdminCreds] = useState(() => {
    try {
      const saved = localStorage.getItem("innovo_2026_admin");
      return saved ? JSON.parse(saved) : INITIAL_ADMIN;
    } catch {
      return INITIAL_ADMIN;
    }
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState("matches");
  const [groupFilter, setGroupFilter] = useState("ALL");
  const [teamFilter, setTeamFilter] = useState("ALL");
  const [editingMatchId, setEditingMatchId] = useState(null);
  const [matchDraft, setMatchDraft] = useState(null);
  const [scorerTeamId, setScorerTeamId] = useState("");
  const [scorerPlayerName, setScorerPlayerName] = useState("");
  const [newPlayerDrafts, setNewPlayerDrafts] = useState({});
  const [previewPosterModal, setPreviewPosterModal] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [cloudStatus, setCloudStatus] = useState(
    isCloudConfigured() ? "connected" : "local"
  );

  const [newEmail, setNewEmail] = useState(adminCreds.email);
  const [newPassword, setNewPassword] = useState(adminCreds.password);

  const currentBundle = leaguesData[activeSport] || DEFAULT_LEAGUES_DATA.football;
  const teams = currentBundle.teams;
  const matches = currentBundle.matches;
  const leagueLogo = currentBundle.leagueLogo;

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  };

  const handleSwitchSport = (nextSport) => {
    if (nextSport === activeSport) return;
    setActiveSport(nextSport);
    setGroupFilter("ALL");
    setTeamFilter("ALL");
    setEditingMatchId(null);
    setMatchDraft(null);
    if (activeTab === "knockout" && nextSport === "handball") {
      setActiveTab("matches");
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(
        "innovo_2026_unified_leagues",
        JSON.stringify(leaguesData)
      );
      localStorage.setItem(
        "innovo_2026_teams",
        JSON.stringify(leaguesData.football.teams)
      );
      localStorage.setItem(
        "innovo_2026_matches",
        JSON.stringify(leaguesData.football.matches)
      );
      localStorage.setItem(
        "innovo_2026_logo",
        leaguesData.football.leagueLogo || ""
      );
    } catch {}
  }, [leaguesData]);

  useEffect(() => {
    try {
      localStorage.setItem("innovo_2026_admin", JSON.stringify(adminCreds));
    } catch {}
  }, [adminCreds]);

  const syncToCloud = async (nextLeagues) => {
    if (!isCloudConfigured()) return;
    try {
      await fetch(`${FIREBASE_DB_URL}/leagueData.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teams: nextLeagues.football.teams,
          matches: nextLeagues.football.matches,
          leagueLogo: nextLeagues.football.leagueLogo || "",
          leagues: {
            football: nextLeagues.football,
            handball: nextLeagues.handball,
          },
          updatedAt: Date.now(),
        }),
      });
      setCloudStatus("connected");
    } catch {
      setCloudStatus("local");
    }
  };

  const pullFromCloud = useCallback(async (showFeedback = false) => {
    if (!isCloudConfigured()) return;
    if (showFeedback) setIsRefreshing(true);
    try {
      let res = await fetch(`${FIREBASE_DB_URL}/leagueData.json`);
      let data = res.ok ? await res.json() : null;

      if (!data) {
        res = await fetch(`${FIREBASE_DB_URL}/.json`);
        if (!res.ok) {
          setCloudStatus("local");
          if (showFeedback) showToast("تعذر التحديث من السحابة حالياً");
          return;
        }
        data = await res.json();
      }

      if (data) {
        setLeaguesData((prev) => parseCloudPayload(data, prev));
      }
      setCloudStatus("connected");
      if (showFeedback) showToast("تم تحديث النتائج من السحابة");
    } catch {
      setCloudStatus("local");
      if (showFeedback) showToast("تعذر التحديث من السحابة حالياً");
    } finally {
      if (showFeedback) setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    pullFromCloud(false);
  }, [pullFromCloud]);

  const updateSportData = (sportKey, updater, shouldSync = true) => {
    setLeaguesData((prev) => {
      const current = prev[sportKey] || DEFAULT_LEAGUES_DATA[sportKey];
      const patched =
        typeof updater === "function" ? updater(current) : { ...current, ...updater };
      const nextAll = {
        ...prev,
        [sportKey]: {
          ...current,
          ...patched,
        },
      };
      if (shouldSync) {
        syncToCloud(nextAll);
      }
      return nextAll;
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginEmail.trim().toLowerCase() === adminCreds.email.toLowerCase() &&
      loginPassword === adminCreds.password
    ) {
      setIsAdmin(true);
      setShowLoginModal(false);
      setLoginError("");
      setLoginEmail("");
      setLoginPassword("");
      showToast("تم تسجيل دخول المشرف بنجاح");
    } else {
      setLoginError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    if (activeTab === "admin") setActiveTab("matches");
    showToast("تم تسجيل الخروج - وضع المشاهدة للطلاب");
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("تم نسخ رابط المتابعة لمشاركته مع المدرسة والطلاب");
  };

  const handleImageUpload = (e, callback, successText = "تم رفع الصورة بنجاح") => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        callback(reader.result);
        showToast(successText);
      }
    };
    reader.readAsDataURL(file);
  };

  const getTeam = (id) => teams.find((t) => t.id === id);

  const standings = useMemo(() => {
    const buildRows = (poolTeams, poolMatches) => {
      const finishedPool = poolMatches.filter(
        (m) =>
          m.status === "finished" &&
          m.homeScore !== null &&
          m.awayScore !== null &&
          m.homeScore !== "" &&
          m.awayScore !== ""
      );

      const table = poolTeams.map((team) => ({
        team,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        gf: 0,
        ga: 0,
        gd: 0,
        points: 0,
        yellow: 0,
        red: 0,
        fairPlayScore: 0,
      }));

      const mapById = Object.fromEntries(table.map((row) => [row.team.id, row]));

      for (const m of finishedPool) {
        const h = mapById[m.homeId];
        const a = mapById[m.awayId];
        if (!h || !a) continue;

        const hs = Number(m.homeScore);
        const as = Number(m.awayScore);

        h.played += 1;
        a.played += 1;
        h.gf += hs;
        h.ga += as;
        a.gf += as;
        a.ga += hs;
        h.gd = h.gf - h.ga;
        a.gd = a.gf - a.ga;

        h.yellow += Number(m.homeYellow || 0);
        a.yellow += Number(m.awayYellow || 0);
        h.red += Number(m.homeRed || 0);
        a.red += Number(m.awayRed || 0);

        if (hs > as) {
          h.won += 1;
          h.points += 2;
          a.lost += 1;
        } else if (as > hs) {
          a.won += 1;
          a.points += 2;
          h.lost += 1;
        } else {
          h.drawn += 1;
          a.drawn += 1;
          h.points += 1;
          a.points += 1;
        }
      }

      for (const row of table) {
        row.fairPlayScore = row.yellow * 1 + row.red * 3;
      }

      const headToHead = (id1, id2) => {
        let p1 = 0,
          p2 = 0,
          gd1 = 0,
          gd2 = 0;
        for (const m of finishedPool) {
          if (
            (m.homeId === id1 && m.awayId === id2) ||
            (m.homeId === id2 && m.awayId === id1)
          ) {
            const hs = Number(m.homeScore);
            const as = Number(m.awayScore);
            const s1 = m.homeId === id1 ? hs : as;
            const s2 = m.homeId === id1 ? as : hs;
            gd1 += s1 - s2;
            gd2 += s2 - s1;
            if (s1 > s2) p1 += 2;
            else if (s2 > s1) p2 += 2;
            else {
              p1 += 1;
              p2 += 1;
            }
          }
        }
        return { p1, p2, gd1, gd2 };
      };

      table.sort((x, y) => {
        if (y.points !== x.points) return y.points - x.points;
        const h2h = headToHead(x.team.id, y.team.id);
        if (h2h.p2 !== h2h.p1) return h2h.p2 - h2h.p1;
        if (h2h.gd2 !== h2h.gd1) return h2h.gd2 - h2h.gd1;
        if (y.gd !== x.gd) return y.gd - x.gd;
        if (y.gf !== x.gf) return y.gf - x.gf;
        if (activeSport === "football" && x.fairPlayScore !== y.fairPlayScore) {
          return x.fairPlayScore - y.fairPlayScore;
        }
        return x.team.name.localeCompare(y.team.name, "ar");
      });

      return table;
    };

    if (activeSport === "handball") {
      return {
        MAIN: buildRows(
          teams,
          matches.filter((m) => m.group === "MAIN")
        ),
        A: [],
        B: [],
      };
    }

    return {
      MAIN: [],
      A: buildRows(
        teams.filter((t) => t.group === "A"),
        matches.filter((m) => m.group === "A")
      ),
      B: buildRows(
        teams.filter((t) => t.group === "B"),
        matches.filter((m) => m.group === "B")
      ),
    };
  }, [activeSport, teams, matches]);

  const resolvedMatches = useMemo(() => {
    if (activeSport === "handball") {
      const prelimFinished =
        matches.filter((m) => m.group === "MAIN").length > 0 &&
        matches
          .filter((m) => m.group === "MAIN")
          .every((m) => m.status === "finished") &&
        standings.MAIN.length >= 4;

      const firstId = prelimFinished ? standings.MAIN[0]?.team?.id || null : null;
      const secondId = prelimFinished ? standings.MAIN[1]?.team?.id || null : null;
      const thirdId = prelimFinished ? standings.MAIN[2]?.team?.id || null : null;
      const fourthId = prelimFinished ? standings.MAIN[3]?.team?.id || null : null;

      return matches.map((m) => {
        if (m.id === 7) {
          return {
            ...m,
            homeId: m.homeId || thirdId,
            awayId: m.awayId || fourthId,
          };
        }
        if (m.id === 8) {
          return {
            ...m,
            homeId: m.homeId || firstId,
            awayId: m.awayId || secondId,
          };
        }
        return m;
      });
    }

    const groupAFinished =
      matches
        .filter((m) => m.group === "A")
        .every((m) => m.status === "finished") && standings.A.length >= 2;
    const groupBFinished =
      matches
        .filter((m) => m.group === "B")
        .every((m) => m.status === "finished") && standings.B.length >= 2;

    const a1 = groupAFinished ? standings.A[0]?.team?.id || null : null;
    const a2 = groupAFinished ? standings.A[1]?.team?.id || null : null;
    const b1 = groupBFinished ? standings.B[0]?.team?.id || null : null;
    const b2 = groupBFinished ? standings.B[1]?.team?.id || null : null;

    const getWinnerLoser = (match) => {
      if (
        !match ||
        match.status !== "finished" ||
        match.homeScore === null ||
        match.awayScore === null ||
        match.homeScore === "" ||
        match.awayScore === "" ||
        !match.homeId ||
        !match.awayId
      ) {
        return { winnerId: null, loserId: null };
      }
      const hs = Number(match.homeScore);
      const as = Number(match.awayScore);
      if (hs > as) return { winnerId: match.homeId, loserId: match.awayId };
      if (as > hs) return { winnerId: match.awayId, loserId: match.homeId };
      return { winnerId: null, loserId: null };
    };

    const baseKo = matches.map((m) => {
      if (m.id === 13) {
        return {
          ...m,
          homeId: m.homeId || a1,
          awayId: m.awayId || b2,
        };
      }
      if (m.id === 14) {
        return {
          ...m,
          homeId: m.homeId || b1,
          awayId: m.awayId || a2,
        };
      }
      return m;
    });

    const sf1 = baseKo.find((m) => m.id === 13);
    const sf2 = baseKo.find((m) => m.id === 14);
    const res1 = getWinnerLoser(sf1);
    const res2 = getWinnerLoser(sf2);

    return baseKo.map((m) => {
      if (m.id === 15) {
        return {
          ...m,
          homeId: m.homeId || res1.loserId,
          awayId: m.awayId || res2.loserId,
        };
      }
      if (m.id === 16) {
        return {
          ...m,
          homeId: m.homeId || res1.winnerId,
          awayId: m.awayId || res2.winnerId,
        };
      }
      return m;
    });
  }, [activeSport, matches, standings]);

  const topScorers = useMemo(() => {
    const map = new Map();

    for (const m of matches) {
      if (!Array.isArray(m.scorers)) continue;
      for (const sc of m.scorers) {
        const cleanName = cleanPlayerName(sc.playerName);
        if (!cleanName || !sc.teamId) continue;
        const key = `${sc.teamId}__${cleanName}`;
        const teamObj = getTeam(sc.teamId);
        const existing = map.get(key) || {
          key,
          playerName: cleanName,
          teamId: sc.teamId,
          teamName: teamObj?.name || sc.teamId,
          teamColor: teamObj?.color || "#1e293b",
          teamLogo: teamObj?.logo || "",
          group: teamObj?.group || "",
          goals: 0,
        };
        existing.goals += 1;
        map.set(key, existing);
      }
    }

    return Array.from(map.values()).sort((a, b) => {
      if (b.goals !== a.goals) return b.goals - a.goals;
      return a.playerName.localeCompare(b.playerName, "ar");
    });
  }, [matches, teams]);

  const startEditMatch = (match) => {
    if (!isAdmin) return;
    const defaultTeam = match.homeId || match.awayId || "";
    const firstPlayer =
      cleanPlayerName(getTeam(defaultTeam)?.players?.[0] || "");
    setEditingMatchId(match.id);
    setMatchDraft({
      homeId: match.homeId || "",
      awayId: match.awayId || "",
      homeScore: match.homeScore ?? "",
      awayScore: match.awayScore ?? "",
      status: match.status || "upcoming",
      homeYellow: match.homeYellow ?? 0,
      awayYellow: match.awayYellow ?? 0,
      homeRed: match.homeRed ?? 0,
      awayRed: match.awayRed ?? 0,
      scorers: Array.isArray(match.scorers) ? match.scorers : [],
      motmPoster: typeof match.motmPoster === "string" ? match.motmPoster : "",
      note: match.note || "",
    });
    setScorerTeamId(defaultTeam);
    setScorerPlayerName(firstPlayer);
  };

  const handleAddScorer = (adjustScoreAutomatically = true) => {
    if (!matchDraft || !scorerTeamId || !scorerPlayerName.trim()) return;
    const cleaned = cleanPlayerName(scorerPlayerName);
    const newEntry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      teamId: scorerTeamId,
      playerName: cleaned,
    };

    let nextHomeScore = matchDraft.homeScore;
    let nextAwayScore = matchDraft.awayScore;

    if (adjustScoreAutomatically) {
      if (scorerTeamId === matchDraft.homeId) {
        nextHomeScore = Number(matchDraft.homeScore || 0) + 1;
      } else if (scorerTeamId === matchDraft.awayId) {
        nextAwayScore = Number(matchDraft.awayScore || 0) + 1;
      }
    }

    setMatchDraft({
      ...matchDraft,
      homeScore: nextHomeScore,
      awayScore: nextAwayScore,
      scorers: [...(matchDraft.scorers || []), newEntry],
    });
  };

  const handleRemoveScorer = (scorerId, adjustScoreAutomatically = true) => {
    if (!matchDraft) return;
    const target = (matchDraft.scorers || []).find((s) => s.id === scorerId);
    const remaining = (matchDraft.scorers || []).filter((s) => s.id !== scorerId);

    let nextHomeScore = matchDraft.homeScore;
    let nextAwayScore = matchDraft.awayScore;

    if (adjustScoreAutomatically && target) {
      if (
        target.teamId === matchDraft.homeId &&
        matchDraft.homeScore !== "" &&
        Number(matchDraft.homeScore) > 0
      ) {
        nextHomeScore = Number(matchDraft.homeScore) - 1;
      } else if (
        target.teamId === matchDraft.awayId &&
        matchDraft.awayScore !== "" &&
        Number(matchDraft.awayScore) > 0
      ) {
        nextAwayScore = Number(matchDraft.awayScore) - 1;
      }
    }

    setMatchDraft({
      ...matchDraft,
      homeScore: nextHomeScore,
      awayScore: nextAwayScore,
      scorers: remaining,
    });
  };

  const saveMatchEdit = (id) => {
    if (!isAdmin || !matchDraft) return;
    const nextMatches = matches.map((m) =>
      m.id === id
        ? {
            ...m,
            homeId: matchDraft.homeId || null,
            awayId: matchDraft.awayId || null,
            homeScore:
              matchDraft.homeScore === "" ? null : Number(matchDraft.homeScore),
            awayScore:
              matchDraft.awayScore === "" ? null : Number(matchDraft.awayScore),
            status: matchDraft.status,
            homeYellow: Number(matchDraft.homeYellow || 0),
            awayYellow: Number(matchDraft.awayYellow || 0),
            homeRed: Number(matchDraft.homeRed || 0),
            awayRed: Number(matchDraft.awayRed || 0),
            scorers: Array.isArray(matchDraft.scorers) ? matchDraft.scorers : [],
            motmPoster:
              typeof matchDraft.motmPoster === "string" ? matchDraft.motmPoster : "",
            note: matchDraft.note,
          }
        : m
    );
    updateSportData(activeSport, (cur) => ({ ...cur, matches: nextMatches }), true);
    setEditingMatchId(null);
    setMatchDraft(null);
    showToast("تم حفظ النتيجة والهدافين وبوستر الأفضل في المباراة");
  };

  const applyWalkover = (winnerSide) => {
    if (!matchDraft) return;
    setMatchDraft({
      ...matchDraft,
      homeScore: winnerSide === "home" ? 3 : 0,
      awayScore: winnerSide === "away" ? 3 : 0,
      status: "finished",
      note:
        matchDraft.note ||
        (winnerSide === "home"
          ? "فوز بالانسحاب (3 - 0) حسب اللائحة"
          : "فوز بالانسحاب (0 - 3) حسب اللائحة"),
    });
  };

  const handleShareMatchSummary = (match) => {
    const hName = getTeam(match.homeId)?.name || match.homeLabel || "الطرف الأول";
    const aName = getTeam(match.awayId)?.name || match.awayLabel || "الطرف الثاني";
    const scoreText =
      match.homeScore !== null && match.awayScore !== null
        ? `${hName} (${match.homeScore}) - (${match.awayScore}) ${aName}`
        : `${hName} vs ${aName}`;

    const headerTitle =
      activeSport === "handball"
        ? "🤾‍♀️ دوري كرة اليد للبنات — INNOVO 2026"
        : "⚽ INNOVO SPORTS LEAGUE 2026–2027 (4×4)";

    const lines = [
      headerTitle,
      `📌 ${match.stage} • ${match.date}`,
      `🏆 النتيجة: ${scoreText}`,
    ];

    if (Array.isArray(match.scorers) && match.scorers.length > 0) {
      const scorersList = match.scorers
        .map((s) => `${s.playerName} (${getTeam(s.teamId)?.name || ""})`)
        .join("، ");
      lines.push(`🥅 الأهداف: ${scorersList}`);
    }

    if (match.motmPoster) {
      lines.push(`⭐ بوستر أفضل لاعبة/لاعب متاح على الموقع`);
    }

    lines.push(`🔗 ${window.location.href}`);

    navigator.clipboard?.writeText(lines.join("\n"));
    showToast("تم نسخ ملخص المباراة للمشاركة على واتساب");
  };

  const filteredMatches = useMemo(() => {
    return resolvedMatches.filter((m) => {
      if (groupFilter !== "ALL" && m.group !== groupFilter) return false;
      if (
        teamFilter !== "ALL" &&
        m.homeId !== teamFilter &&
        m.awayId !== teamFilter
      )
        return false;
      return true;
    });
  }, [resolvedMatches, groupFilter, teamFilter]);

  const finishedCount = matches.filter((m) => m.status === "finished").length;
  const remainingCount = matches.length - finishedCount;

  const exportBackup = () => {
    const data = JSON.stringify({ leagues: leaguesData }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "innovo-school-league-2026-all-sports-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("تم تحميل نسخة احتياطية JSON للبطولتين");
  };

  const importBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const nextLeagues = parseCloudPayload(parsed, leaguesData);
        setLeaguesData(nextLeagues);
        syncToCloud(nextLeagues);
        showToast("تم استعادة النسخة الاحتياطية ومزامنتها");
      } catch {
        showToast("ملف النسخة الاحتياطية غير صالح");
      }
    };
    reader.readAsText(file);
  };

  const resetCurrentSportData = () => {
    if (!isAdmin) return;
    const sportLabel =
      activeSport === "handball" ? "دوري كرة اليد للبنات" : "دوري كرة القدم للبنين";
    if (
      window.confirm(
        `هل أنت متأكد من إعادة ضبط جميع نتائج وهدافي وفرق ولوجو (${sportLabel}) إلى الوضع الافتراضي؟`
      )
    ) {
      updateSportData(activeSport, DEFAULT_LEAGUES_DATA[activeSport], true);
      showToast(`تمت إعادة ضبط ${sportLabel} للوضع الافتراضي`);
    }
  };

  const renderTeamBadge = (team, fallbackLabel = "سيُحدد") => {
    if (!team) {
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {fallbackLabel}
        </span>
      );
    }
    return (
      <div className="flex items-center gap-2.5">
        {team.logo ? (
          <img
            src={team.logo}
            alt={team.name}
            className="h-8 w-8 rounded-full border border-slate-200 object-cover bg-white"
          />
        ) : (
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
            style={{ backgroundColor: team.color || "#1e293b" }}
          >
            {team.id}
          </span>
        )}
        <span className="font-bold text-slate-900">{team.name}</span>
      </div>
    );
  };

  const activeDraftTeams = useMemo(() => {
    if (!matchDraft) return [];
    const list = [];
    if (matchDraft.homeId && getTeam(matchDraft.homeId)) {
      list.push(getTeam(matchDraft.homeId));
    }
    if (
      matchDraft.awayId &&
      matchDraft.awayId !== matchDraft.homeId &&
      getTeam(matchDraft.awayId)
    ) {
      list.push(getTeam(matchDraft.awayId));
    }
    return list.length > 0 ? list : teams;
  }, [matchDraft, teams]);

  const koMatches = useMemo(
    () => resolvedMatches.filter((m) => m.group === "KO"),
    [resolvedMatches]
  );

  const sportTitle =
    activeSport === "handball"
      ? "INNOVO HANDBALL LEAGUE (GIRLS)"
      : "INNOVO SPORTS LEAGUE 2026–2027";

  const sportBadge =
    activeSport === "handball" ? "كرة يد • بنات (4 فرق)" : "4 × 4 • بنين";

  const sportSubtitle =
    activeSport === "handball"
      ? "Innovo Applied Technology School • 30 نوفمبر - 31 ديسمبر 2026 • 10:30 - 10:55 ص"
      : "Innovo Applied Technology School • DISCIPLINE • TEAMWORK • CHAMPIONSHIP";

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-slate-950 text-slate-900"
      style={{
        backgroundImage: `url(${POSTER_BG_URL})`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="pointer-events-none fixed inset-0 backdrop-blur-[2px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(2, 6, 23, 0.72) 0%, rgba(15, 23, 42, 0.62) 50%, rgba(2, 6, 23, 0.82) 100%)",
        }}
      />

      <div
        dir="ltr"
        className="pointer-events-none fixed bottom-2.5 right-3 z-30 select-none rounded-lg bg-slate-950/65 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-blue-100/80 backdrop-blur-xs border border-blue-400/20"
      >
        © Omar Abdulrahman Gouda
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        {toastMsg && (
          <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl border border-blue-400/20">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        <header className="border-b border-blue-500/20 bg-white/95 backdrop-blur-md shadow-sm">
          <div className="mx-auto max-w-6xl px-4 py-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                {leagueLogo ? (
                  <img
                    src={leagueLogo}
                    alt="شعار البطولة"
                    className="h-14 w-14 rounded-2xl border border-slate-200 object-cover bg-white shadow-sm"
                  />
                ) : (
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-sm ${
                      activeSport === "handball"
                        ? "bg-gradient-to-br from-rose-600 to-pink-500"
                        : "bg-gradient-to-br from-blue-700 to-blue-500"
                    }`}
                  >
                    <Trophy className="h-7 w-7" />
                  </div>
                )}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      {sportTitle}
                    </h1>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                        activeSport === "handball"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-blue-50 text-blue-700 border-blue-200"
                      }`}
                    >
                      {sportBadge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                    {sportSubtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => pullFromCloud(true)}
                  disabled={isRefreshing}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-4 w-4 text-emerald-600 ${
                      isRefreshing ? "animate-spin" : ""
                    }`}
                  />
                  <span>{isRefreshing ? "جاري التحديث..." : "تحديث النتائج"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <Share2 className="h-4 w-4 text-blue-600" />
                  <span>مشاركة للطلاب</span>
                </button>

                {isAdmin ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-rose-700"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>خروج المشرف</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowLoginModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Lock className="h-4 w-4 text-amber-400" />
                    <span>دخول المشرف</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/95 p-2">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleSwitchSport("football")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition ${
                    activeSport === "football"
                      ? "bg-blue-700 text-white shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>⚽ دوري كرة القدم (بنين • 4×4)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchSport("handball")}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition ${
                    activeSport === "handball"
                      ? "bg-rose-600 text-white shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <span>🤾‍♀️ دوري كرة اليد (بنات)</span>
                </button>
              </div>

              <span className="px-2 text-[11px] font-semibold text-slate-500">
                {activeSport === "handball"
                  ? "شوطان × 10 د + 5 د استراحة • ملعب واحد (10:30 - 10:55 ص)"
                  : "8 فرق • مجموعتان • نصف نهائي ونهائي"}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
                <div className="text-xs text-slate-500">إجمالي المباريات</div>
                <div className="mt-1 text-lg font-extrabold text-slate-900">
                  {matches.length} مباريات
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
                <div className="text-xs text-slate-500">المباريات المنتهية</div>
                <div className="mt-1 text-lg font-extrabold text-emerald-600">
                  {finishedCount}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
                <div className="text-xs text-slate-500">المباريات المتبقية</div>
                <div className="mt-1 text-lg font-extrabold text-blue-600">
                  {remainingCount}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-3">
                <div className="text-xs text-slate-500">موعد النهائي</div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  الخميس 31 ديسمبر 2026
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <nav className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveTab("matches")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === "matches"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Calendar className="h-4 w-4" />
                  <span>النتائج والجدول</span>
                </button>
                <button
                  onClick={() => setActiveTab("standings")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === "standings"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Trophy className="h-4 w-4" />
                  <span>
                    {activeSport === "handball"
                      ? "ترتيب الدور التمهيدي"
                      : "ترتيب المجموعات"}
                  </span>
                </button>
                {activeSport === "football" && (
                  <button
                    onClick={() => setActiveTab("knockout")}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                      activeTab === "knockout"
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <GitBranch className="h-4 w-4" />
                    <span>الأدوار الإقصائية</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveTab("scorers")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === "scorers"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Award className="h-4 w-4" />
                  <span>الهدافون</span>
                </button>
                <button
                  onClick={() => setActiveTab("teams")}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                    activeTab === "teams"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Users className="h-4 w-4" />
                  <span>
                    {activeSport === "handball"
                      ? "الفرق واللاعبات"
                      : "الفرق واللاعبون"}
                  </span>
                </button>
                {isAdmin && (
                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold transition ${
                      activeTab === "admin"
                        ? "bg-amber-500 text-slate-950 shadow-sm"
                        : "bg-amber-100 text-amber-900 hover:bg-amber-200"
                    }`}
                  >
                    <Shield className="h-4 w-4" />
                    <span>إدارة الفرق واللوجو</span>
                  </button>
                )}
              </nav>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border bg-slate-50 border-slate-200 text-slate-600">
                  <Cloud
                    className={`h-3.5 w-3.5 ${
                      cloudStatus === "connected"
                        ? "text-emerald-600"
                        : "text-amber-500"
                    }`}
                  />
                  <span>
                    {cloudStatus === "connected"
                      ? "متصل بالسحابة (تحديث يدوي)"
                      : "تخزين محلي"}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold border bg-slate-50 border-slate-200 text-slate-600">
                  {isAdmin ? (
                    <>
                      <Unlock className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">وضع المشرف: التعديل مفعّل</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5 text-slate-500" />
                      <span>وضع المتابعة للطلاب (للقراءة فقط)</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
          {activeTab === "matches" && (
            <div className="space-y-4">
              {activeSport === "football" && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                      <Filter className="h-3.5 w-3.5" />
                      تصفية:
                    </span>
                    {[
                      { id: "ALL", label: "الكل (16)" },
                      { id: "A", label: "Group A" },
                      { id: "B", label: "Group B" },
                      { id: "KO", label: "الأدوار الإقصائية" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setGroupFilter(f.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          groupFilter === f.id
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="ALL">كل الفرق</option>
                    {teams.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} (Group {t.group})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {activeSport === "handball" && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200/80 bg-white/95 backdrop-blur-sm p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600">
                      <Filter className="h-3.5 w-3.5 text-rose-600" />
                      المرحلة:
                    </span>
                    {[
                      { id: "ALL", label: "الكل (8 مباريات)" },
                      { id: "MAIN", label: "الدور التمهيدي (6)" },
                      { id: "KO", label: "الثالث والرابع والنهائي (2)" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setGroupFilter(f.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          groupFilter === f.id
                            ? "bg-rose-600 text-white"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 focus:border-rose-500 focus:outline-none"
                  >
                    <option value="ALL">كل الفرق الأربعة</option>
                    {teams.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-3">
                {filteredMatches.map((match) => {
                  const homeTeam = getTeam(match.homeId);
                  const awayTeam = getTeam(match.awayId);
                  const isEditing = editingMatchId === match.id && isAdmin;
                  const matchScorers = Array.isArray(match.scorers) ? match.scorers : [];
                  const homeScorers = matchScorers.filter(
                    (s) => s.teamId === match.homeId
                  );
                  const awayScorers = matchScorers.filter(
                    (s) => s.teamId === match.awayId
                  );

                  return (
                    <div
                      key={match.id}
                      className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4 shadow-sm transition hover:border-blue-300"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs text-slate-500">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                            مباراة #{match.id}
                          </span>
                          <span className="font-semibold text-blue-700">{match.stage}</span>
                          <span>•</span>
                          <span>{match.date}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {match.time}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {match.status === "live" && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-700">
                              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-600" />
                              مباشر الآن
                            </span>
                          )}
                          {match.status === "finished" && (
                            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                              انتهت
                            </span>
                          )}
                          {match.status === "upcoming" && (
                            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-600">
                              لم تبدأ
                            </span>
                          )}

                          {match.status === "finished" && (
                            <button
                              type="button"
                              onClick={() => handleShareMatchSummary(match)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
                              title="نسخ ملخص النتيجة لواتساب"
                            >
                              <MessageSquareShare className="h-3.5 w-3.5" />
                              <span>مشاركة النتيجة</span>
                            </button>
                          )}

                          {isAdmin && !isEditing && (
                            <button
                              onClick={() => startEditMatch(match)}
                              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-100"
                            >
                              <Edit3 className="h-3.5 w-3.5" />
                              <span>تعديل النتيجة والهدافين</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {!isEditing ? (
                        <>
                          <div className="mt-3 flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex w-full items-center justify-between sm:w-2/5 sm:justify-start">
                              {renderTeamBadge(homeTeam, match.homeLabel || "سيُحدد")}
                              {(match.homeYellow > 0 || match.homeRed > 0) && (
                                <div className="flex items-center gap-1 text-xs">
                                  {match.homeYellow > 0 && (
                                    <span className="rounded bg-amber-300 px-1.5 py-0.5 font-bold text-slate-900">
                                      {match.homeYellow}🟨
                                    </span>
                                  )}
                                  {match.homeRed > 0 && (
                                    <span className="rounded bg-rose-600 px-1.5 py-0.5 font-bold text-white">
                                      {match.homeRed}🟥
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-900 px-5 py-2 text-lg font-extrabold text-white">
                              <span>{match.homeScore ?? "-"}</span>
                              <span className="text-slate-400">:</span>
                              <span>{match.awayScore ?? "-"}</span>
                            </div>

                            <div className="flex w-full items-center justify-between sm:w-2/5 sm:justify-end">
                              {(match.awayYellow > 0 || match.awayRed > 0) && (
                                <div className="mr-2 flex items-center gap-1 text-xs">
                                  {match.awayYellow > 0 && (
                                    <span className="rounded bg-amber-300 px-1.5 py-0.5 font-bold text-slate-900">
                                      {match.awayYellow}🟨
                                    </span>
                                  )}
                                  {match.awayRed > 0 && (
                                    <span className="rounded bg-rose-600 px-1.5 py-0.5 font-bold text-white">
                                      {match.awayRed}🟥
                                    </span>
                                  )}
                                </div>
                              )}
                              {renderTeamBadge(awayTeam, match.awayLabel || "سيُحدد")}
                            </div>
                          </div>

                          {(matchScorers.length > 0 || match.motmPoster) && (
                            <div className="mt-3 flex flex-col gap-2.5 border-t border-slate-100 pt-2.5 text-xs sm:flex-row sm:items-center sm:justify-between">
                              <div className="flex flex-1 flex-wrap items-center gap-2">
                                {homeScorers.map((sc) => (
                                  <span
                                    key={sc.id}
                                    className="rounded-md bg-blue-50 px-2 py-0.5 font-semibold text-blue-800 border border-blue-100"
                                  >
                                    ⚽ {sc.playerName} ({homeTeam?.name})
                                  </span>
                                ))}
                                {awayScorers.map((sc) => (
                                  <span
                                    key={sc.id}
                                    className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800 border border-emerald-100"
                                  >
                                    ⚽ {sc.playerName} ({awayTeam?.name})
                                  </span>
                                ))}
                              </div>

                              {match.motmPoster && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPreviewPosterModal({
                                      title: `رجل/أفضل لاعب المباراة • مباراة #${match.id}`,
                                      subtitle: `${homeTeam?.name || match.homeLabel} vs ${
                                        awayTeam?.name || match.awayLabel
                                      }`,
                                      poster: match.motmPoster,
                                    })
                                  }
                                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-extrabold text-amber-900 transition hover:bg-amber-100"
                                >
                                  <img
                                    src={match.motmPoster}
                                    alt="بوستر رجل المباراة"
                                    className="h-7 w-7 rounded-md object-cover border border-amber-300"
                                  />
                                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                  <span>بوستر رجل المباراة</span>
                                </button>
                              )}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="mt-4 space-y-4 rounded-xl bg-slate-50 p-4 border border-slate-200">
                          {match.group === "KO" && (
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                              <div>
                                <label className="mb-1 block text-xs font-bold text-slate-700">
                                  الطرف الأول ({match.homeLabel})
                                </label>
                                <select
                                  value={matchDraft.homeId}
                                  onChange={(e) =>
                                    setMatchDraft({ ...matchDraft, homeId: e.target.value })
                                  }
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                >
                                  <option value="">ترشيح تلقائي حسب الجدول</option>
                                  {teams.map((t) => (
                                    <option key={t.id} value={t.id}>
                                      {t.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="mb-1 block text-xs font-bold text-slate-700">
                                  الطرف الثاني ({match.awayLabel})
                                </label>
                                <select
                                  value={matchDraft.awayId}
                                  onChange={(e) =>
                                    setMatchDraft({ ...matchDraft, awayId: e.target.value })
                                  }
                                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                >
                                  <option value="">ترشيح تلقائي حسب الجدول</option>
                                  {teams.map((t) => (
                                    <option key={t.id} value={t.id}>
                                      {t.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            <div>
                              <label className="mb-1 block text-xs font-bold text-slate-700">
                                أهداف {homeTeam?.name || "الطرف 1"}
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.homeScore}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, homeScore: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-base font-bold"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold text-slate-700">
                                أهداف {awayTeam?.name || "الطرف 2"}
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.awayScore}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, awayScore: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-base font-bold"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold text-slate-700">
                                حالة المباراة
                              </label>
                              <select
                                value={matchDraft.status}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, status: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                              >
                                <option value="upcoming">لم تبدأ</option>
                                <option value="live">مباشر الآن</option>
                                <option value="finished">انتهت</option>
                              </select>
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold text-slate-700">
                                انسحاب سريع (3 - 0)
                              </label>
                              <div className="flex gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => applyWalkover("home")}
                                  className="flex-1 rounded-lg bg-amber-100 px-2 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200"
                                >
                                  فوز الأول 3-0
                                </button>
                                <button
                                  type="button"
                                  onClick={() => applyWalkover("away")}
                                  className="flex-1 rounded-lg bg-amber-100 px-2 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200"
                                >
                                  فوز الثاني 3-0
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div>
                                <div className="text-xs font-extrabold text-amber-950">
                                  ⭐ رجل المباراة (بوستر الطالب / الطالبة)
                                </div>
                                <p className="text-[11px] text-amber-800">
                                  ارفع صورة مضغوطة أو ضع رابط صورة مباشر لتقليل استهلاك البيانات
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400">
                                  <ImageIcon className="h-3.5 w-3.5" />
                                  <span>
                                    {matchDraft.motmPoster
                                      ? "تغيير بوستر رجل المباراة"
                                      : "رفع بوستر رجل المباراة"}
                                  </span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) =>
                                      handleImageUpload(
                                        e,
                                        (imgData) =>
                                          setMatchDraft({
                                            ...matchDraft,
                                            motmPoster: imgData,
                                          }),
                                        "تم إرفاق بوستر رجل المباراة"
                                      )
                                    }
                                  />
                                </label>

                                {matchDraft.motmPoster && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setMatchDraft({ ...matchDraft, motmPoster: "" })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-50"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>إزالة البوستر</span>
                                  </button>
                                )}
                              </div>
                            </div>

                            <input
                              type="text"
                              value={
                                matchDraft.motmPoster?.startsWith("data:")
                                  ? ""
                                  : matchDraft.motmPoster || ""
                              }
                              onChange={(e) =>
                                setMatchDraft({
                                  ...matchDraft,
                                  motmPoster: e.target.value.trim(),
                                })
                              }
                              placeholder="أو الصق رابط صورة مباشر (مثال: https://.../poster.jpg)"
                              className="mt-2.5 w-full rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs"
                            />

                            {matchDraft.motmPoster && (
                              <div className="mt-3 flex items-center gap-3">
                                <img
                                  src={matchDraft.motmPoster}
                                  alt="معاينة بوستر رجل المباراة"
                                  onClick={() =>
                                    setPreviewPosterModal({
                                      title: `رجل/أفضل لاعب المباراة • مباراة #${match.id}`,
                                      subtitle: `${homeTeam?.name || match.homeLabel} vs ${
                                        awayTeam?.name || match.awayLabel
                                      }`,
                                      poster: matchDraft.motmPoster,
                                    })
                                  }
                                  className="h-24 w-20 cursor-pointer rounded-xl border border-amber-300 object-cover shadow-sm"
                                />
                                <span className="text-xs font-semibold text-amber-900">
                                  اضغط على الصورة لمعاينتها بحجم كامل
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-extrabold text-slate-800">
                                ⚽ مسجّلو الأهداف في المباراة
                              </span>
                              <span className="text-[11px] text-slate-500">
                                إضافة هدف تزود نتيجة الفريق تلقائياً (+1)
                              </span>
                            </div>

                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                              <select
                                value={scorerTeamId}
                                onChange={(e) => {
                                  const tid = e.target.value;
                                  setScorerTeamId(tid);
                                  const firstP = cleanPlayerName(
                                    getTeam(tid)?.players?.[0] || ""
                                  );
                                  setScorerPlayerName(firstP);
                                }}
                                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
                              >
                                <option value="">اختر الفريق</option>
                                {activeDraftTeams.map((t) => (
                                  <option key={t.id} value={t.id}>
                                    {t.name}
                                  </option>
                                ))}
                              </select>

                              <select
                                value={scorerPlayerName}
                                onChange={(e) => setScorerPlayerName(e.target.value)}
                                className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800"
                              >
                                <option value="">اختر اللاعب / اللاعبة</option>
                                {(getTeam(scorerTeamId)?.players || []).map((pl, i) => {
                                  const clean = cleanPlayerName(pl);
                                  return (
                                    <option key={i} value={clean}>
                                      {clean}
                                    </option>
                                  );
                                })}
                              </select>

                              <button
                                type="button"
                                onClick={() => handleAddScorer(true)}
                                className="inline-flex items-center justify-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700"
                              >
                                <Plus className="h-3.5 w-3.5" />
                                <span>إضافة هدف</span>
                              </button>
                            </div>

                            {(matchDraft.scorers || []).length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {(matchDraft.scorers || []).map((sc) => {
                                  const tObj = getTeam(sc.teamId);
                                  return (
                                    <span
                                      key={sc.id}
                                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800 border border-slate-200"
                                    >
                                      <span>⚽ {sc.playerName}</span>
                                      <span className="text-[11px] text-slate-500">
                                        ({tObj?.name || sc.teamId})
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => handleRemoveScorer(sc.id, true)}
                                        className="text-rose-600 hover:text-rose-800"
                                        title="حذف الهدف"
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                      </button>
                                    </span>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                            <div>
                              <label className="mb-1 block text-xs text-slate-600">
                                صفراء (الطرف 1)
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.homeYellow}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, homeYellow: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs text-slate-600">
                                حمراء (الطرف 1)
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.homeRed}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, homeRed: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs text-slate-600">
                                صفراء (الطرف 2)
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.awayYellow}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, awayYellow: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs text-slate-600">
                                حمراء (الطرف 2)
                              </label>
                              <input
                                type="number"
                                min="0"
                                value={matchDraft.awayRed}
                                onChange={(e) =>
                                  setMatchDraft({ ...matchDraft, awayRed: e.target.value })
                                }
                                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-1 block text-xs text-slate-600">
                              ملاحظة المباراة (اختياري)
                            </label>
                            <input
                              type="text"
                              value={matchDraft.note}
                              onChange={(e) =>
                                setMatchDraft({ ...matchDraft, note: e.target.value })
                              }
                              placeholder="مثال: رميات ترجيح (7 أمتار) / انسحاب..."
                              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm"
                            />
                          </div>

                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingMatchId(null);
                                setMatchDraft(null);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                            >
                              <X className="h-3.5 w-3.5" />
                              <span>إلغاء</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => saveMatchEdit(match.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>حفظ النتيجة</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {match.note && (
                        <div className="mt-2.5 rounded-lg bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 border border-amber-200/70">
                          {match.note}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "standings" && activeSport === "handball" && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-extrabold text-slate-900">
                    جدول رصد النتائج والترتيب العام — الدور التمهيدي (كرة يد بنات)
                  </h2>
                  <span className="text-xs font-semibold text-emerald-700">
                    الأول والثاني للنهائي • الثالث والرابع لمباراة المركز الثالث
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead className="bg-slate-100/80 text-slate-600">
                      <tr>
                        <th className="px-3 py-2.5 font-bold">#</th>
                        <th className="px-3 py-2.5 font-bold">الفريق</th>
                        <th className="px-2 py-2.5 text-center font-bold">لعب</th>
                        <th className="px-2 py-2.5 text-center font-bold">فاز</th>
                        <th className="px-2 py-2.5 text-center font-bold">تعادل</th>
                        <th className="px-2 py-2.5 text-center font-bold">خسر</th>
                        <th className="px-2 py-2.5 text-center font-bold">له</th>
                        <th className="px-2 py-2.5 text-center font-bold">عليه</th>
                        <th className="px-2 py-2.5 text-center font-bold">الفارق</th>
                        <th className="px-3 py-2.5 text-center font-extrabold text-rose-700">
                          النقاط
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {standings.MAIN.map((row, idx) => (
                        <tr
                          key={row.team.id}
                          className={idx < 2 ? "bg-emerald-50/40" : ""}
                        >
                          <td className="px-3 py-2.5 font-bold">
                            <span
                              className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                                idx < 2
                                  ? "bg-emerald-600 text-white"
                                  : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {idx + 1}
                            </span>
                          </td>
                          <td className="px-3 py-2.5">{renderTeamBadge(row.team)}</td>
                          <td className="px-2 py-2.5 text-center font-semibold">
                            {row.played}
                          </td>
                          <td className="px-2 py-2.5 text-center text-emerald-700 font-bold">
                            {row.won}
                          </td>
                          <td className="px-2 py-2.5 text-center text-slate-600">
                            {row.drawn}
                          </td>
                          <td className="px-2 py-2.5 text-center text-rose-600">
                            {row.lost}
                          </td>
                          <td className="px-2 py-2.5 text-center text-slate-700">
                            {row.gf}
                          </td>
                          <td className="px-2 py-2.5 text-center text-slate-700">
                            {row.ga}
                          </td>
                          <td className="px-2 py-2.5 text-center font-bold">
                            {row.gd > 0 ? `+${row.gd}` : row.gd}
                          </td>
                          <td className="px-3 py-2.5 text-center text-base font-extrabold text-rose-700">
                            {row.points}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>النقاط:</strong> الفوز = 2 نقطة | التعادل = 1 نقطة | الخسارة = 0 نقطة.
                </span>
                <span>
                  <strong>حسم التعادل:</strong> (1) المواجهة المباشرة ← (2) فارق الأهداف العام ← (3) الأكثر تسجيلاً للأهداف.
                </span>
              </div>
            </div>
          )}

          {activeTab === "standings" && activeSport === "football" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {[
                  { code: "A", title: "المجموعة الأولى (Group A)" },
                  { code: "B", title: "المجموعة الثانية (Group B)" },
                ].map((grp) => (
                  <div
                    key={grp.code}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm"
                  >
                    <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 flex items-center justify-between">
                      <h2 className="font-extrabold text-slate-900">{grp.title}</h2>
                      <span className="text-xs font-semibold text-emerald-700">
                        يتأهل الأول والثاني لنصف النهائي
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-right text-xs sm:text-sm">
                        <thead className="bg-slate-100/80 text-slate-600">
                          <tr>
                            <th className="px-3 py-2.5 font-bold">#</th>
                            <th className="px-3 py-2.5 font-bold">الفريق</th>
                            <th className="px-2 py-2.5 text-center font-bold">لعب</th>
                            <th className="px-2 py-2.5 text-center font-bold">فوز</th>
                            <th className="px-2 py-2.5 text-center font-bold">تعادل</th>
                            <th className="px-2 py-2.5 text-center font-bold">خسارة</th>
                            <th className="px-2 py-2.5 text-center font-bold">له:عليه</th>
                            <th className="px-2 py-2.5 text-center font-bold">فارق</th>
                            <th className="px-2 py-2.5 text-center font-bold" title="نقاط اللعب النظيف (الأقل أفضل)">
                              لعب نظيف
                            </th>
                            <th className="px-3 py-2.5 text-center font-extrabold text-blue-700">
                              نقاط
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {standings[grp.code].map((row, idx) => (
                            <tr
                              key={row.team.id}
                              className={idx < 2 ? "bg-emerald-50/40" : ""}
                            >
                              <td className="px-3 py-2.5 font-bold">
                                <span
                                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                                    idx < 2
                                      ? "bg-emerald-600 text-white"
                                      : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                              </td>
                              <td className="px-3 py-2.5">
                                {renderTeamBadge(row.team)}
                              </td>
                              <td className="px-2 py-2.5 text-center font-semibold">
                                {row.played}
                              </td>
                              <td className="px-2 py-2.5 text-center text-emerald-700 font-bold">
                                {row.won}
                              </td>
                              <td className="px-2 py-2.5 text-center text-slate-600">
                                {row.drawn}
                              </td>
                              <td className="px-2 py-2.5 text-center text-rose-600">
                                {row.lost}
                              </td>
                              <td className="px-2 py-2.5 text-center text-slate-700">
                                {row.gf}:{row.ga}
                              </td>
                              <td className="px-2 py-2.5 text-center font-bold">
                                {row.gd > 0 ? `+${row.gd}` : row.gd}
                              </td>
                              <td className="px-2 py-2.5 text-center text-xs font-bold text-slate-600">
                                {row.fairPlayScore}
                              </td>
                              <td className="px-3 py-2.5 text-center text-base font-extrabold text-blue-700">
                                {row.points}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong>معايير الترتيب:</strong> النقاط (2 للفوز، 1 للتعادل) ← المواجهات المباشرة ← فارق الأهداف ← الأهداف المسجلة ← اللعب النظيف.
                </span>
                <span>
                  <strong>اللعب النظيف:</strong> بطاقة صفراء = 1 نقطة، بطاقة حمراء = 3 نقاط (الأقل أفضل).
                </span>
              </div>
            </div>
          )}

          {activeTab === "knockout" && activeSport === "football" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    شجرة الأدوار الإقصائية (Knockout Stage)
                  </h2>
                  <p className="text-xs text-slate-500">
                    يتم ترشيح الفرق تلقائياً فور انتهاء مباريات المجموعات، ويمكن للمشرف تعديل أي طرف يدوياً من تبويب النتائج.
                  </p>
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 border border-blue-200">
                  النهائي: الخميس 31 ديسمبر 2026
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {koMatches.map((m) => {
                  const hTeam = getTeam(m.homeId);
                  const aTeam = getTeam(m.awayId);
                  const isFinal = m.id === 16;
                  return (
                    <div
                      key={m.id}
                      className={`rounded-2xl border p-4 shadow-sm backdrop-blur-sm ${
                        isFinal
                          ? "border-amber-400 bg-amber-50/95"
                          : "border-slate-200 bg-white/95"
                      }`}
                    >
                      <div className="flex items-center justify-between border-b border-slate-200/70 pb-2 text-xs">
                        <span className="font-extrabold text-slate-900">
                          {isFinal ? "🏆 " : ""}
                          {m.stage}
                        </span>
                        <span className="text-slate-500">{m.date}</span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 border border-slate-200/70">
                          {renderTeamBadge(hTeam, m.homeLabel)}
                          <span className="text-base font-extrabold text-slate-900">
                            {m.homeScore ?? "-"}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 border border-slate-200/70">
                          {renderTeamBadge(aTeam, m.awayLabel)}
                          <span className="text-base font-extrabold text-slate-900">
                            {m.awayScore ?? "-"}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "scorers" && (
            <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm overflow-hidden">
              <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5 flex items-center justify-between">
                <h2 className="font-extrabold text-slate-900">
                  جدول هدافي البطولة
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  يُحدّث تلقائياً عند تسجيل الأهداف في المباريات
                </span>
              </div>

              {topScorers.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  لم يتم تسجيل أهداف حتى الآن. عند تعديل أي مباراة وإضافة مسجّلي الأهداف سيظهر الترتيب هنا مباشرة.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead className="bg-slate-100/80 text-slate-600">
                      <tr>
                        <th className="px-4 py-2.5 font-bold">#</th>
                        <th className="px-4 py-2.5 font-bold">
                          {activeSport === "handball" ? "اللاعبة" : "اللاعب"}
                        </th>
                        <th className="px-4 py-2.5 font-bold">الفريق</th>
                        <th className="px-4 py-2.5 text-center font-extrabold text-blue-700">
                          الأهداف
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {topScorers.map((sc, idx) => (
                        <tr key={sc.key} className={idx === 0 ? "bg-amber-50/50" : ""}>
                          <td className="px-4 py-3 font-bold text-slate-700">
                            {idx + 1}
                          </td>
                          <td className="px-4 py-3 font-bold text-slate-900">
                            {sc.playerName}
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-flex items-center gap-2">
                              <span
                                className="h-3 w-3 rounded-full"
                                style={{ backgroundColor: sc.teamColor }}
                              />
                              <span className="font-semibold text-slate-700">
                                {sc.teamName}
                              </span>
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="inline-flex items-center justify-center rounded-full bg-blue-600 px-3 py-0.5 text-xs font-extrabold text-white">
                              {sc.goals} ⚽
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === "teams" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {teams.map((team) => {
                const teamScorers = topScorers.filter((s) => s.teamId === team.id);
                return (
                  <div
                    key={team.id}
                    className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      {renderTeamBadge(team)}
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                        {team.group === "MAIN" ? "دوري" : `Group ${team.group}`}
                      </span>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                      {team.players.map((p, i) => {
                        const clean = cleanPlayerName(p);
                        const playerGoals =
                          teamScorers.find((ts) => ts.playerName === clean)?.goals || 0;
                        return (
                          <li
                            key={i}
                            className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5"
                          >
                            <span>{p}</span>
                            {playerGoals > 0 ? (
                              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                                {playerGoals} ⚽
                              </span>
                            ) : (
                              <span className="text-slate-400">#{i + 1}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "admin" && isAdmin && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900">
                  شعار البطولة الحالية ({activeSport === "handball" ? "كرة يد بنات" : "كرة قدم بنين"}) والمزامنة
                </h2>
                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100">
                    <ImageIcon className="h-4 w-4 text-blue-600" />
                    <span>رفع شعار البطولة / المدرسة</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e, (imgData) => {
                          updateSportData(
                            activeSport,
                            (cur) => ({ ...cur, leagueLogo: imgData }),
                            true
                          );
                        })
                      }
                    />
                  </label>

                  {leagueLogo && (
                    <button
                      onClick={() =>
                        updateSportData(
                          activeSport,
                          (cur) => ({ ...cur, leagueLogo: "" }),
                          true
                        )
                      }
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                    >
                      إزالة الشعار
                    </button>
                  )}

                  <button
                    onClick={() => {
                      syncToCloud(leaguesData);
                      showToast("تمت مزامنة البطولتين مع السحابة الآن");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700"
                  >
                    <Cloud className="h-4 w-4" />
                    <span>مزامنة فورية الآن</span>
                  </button>

                  <button
                    onClick={exportBackup}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" />
                    <span>تصدير نسخة احتياطية</span>
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50">
                    <Upload className="h-4 w-4 text-emerald-600" />
                    <span>استعادة نسخة احتياطية</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={importBackup}
                    />
                  </label>

                  <button
                    onClick={resetCurrentSportData}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>إعادة ضبط البطولة الحالية</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900">
                  تعديل أسماء وشعارات وألوان الفرق
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3"
                    >
                      <div className="flex items-center gap-2.5 flex-1 min-w-[180px]">
                        {team.logo ? (
                          <img
                            src={team.logo}
                            alt={team.name}
                            className="h-10 w-10 rounded-full object-cover border border-slate-200"
                          />
                        ) : (
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                            style={{ backgroundColor: team.color }}
                          >
                            {team.id}
                          </span>
                        )}
                        <input
                          type="text"
                          value={team.name}
                          onChange={(e) => {
                            const updated = teams.map((t) =>
                              t.id === team.id ? { ...t, name: e.target.value } : t
                            );
                            updateSportData(
                              activeSport,
                              (cur) => ({ ...cur, teams: updated }),
                              true
                            );
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={team.color}
                          onChange={(e) => {
                            const updated = teams.map((t) =>
                              t.id === team.id ? { ...t, color: e.target.value } : t
                            );
                            updateSportData(
                              activeSport,
                              (cur) => ({ ...cur, teams: updated }),
                              true
                            );
                          }}
                          className="h-8 w-8 cursor-pointer rounded border border-slate-300 bg-white"
                          title="لون الفريق"
                        />
                        <label className="cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100">
                          لوجو
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageUpload(e, (imgData) => {
                                const updated = teams.map((t) =>
                                  t.id === team.id ? { ...t, logo: imgData } : t
                                );
                                updateSportData(
                                  activeSport,
                                  (cur) => ({ ...cur, teams: updated }),
                                  true
                                );
                              })
                            }
                          />
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900">
                  تعديل قوائم {activeSport === "handball" ? "لاعبات" : "لاعبي"} الفرق
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  عدّل اسم أي {activeSport === "handball" ? "لاعبة" : "لاعب"}، أضف جديداً، أو احذف — يتم الحفظ والمزامنة تلقائياً.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {teams.map((team) => (
                    <div
                      key={team.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                        <span className="font-extrabold text-sm text-slate-900">
                          {team.name}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {team.players.length}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {team.players.map((playerName, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-1.5">
                            <span className="w-6 text-center text-xs font-bold text-slate-400">
                              {pIdx + 1}
                            </span>
                            <input
                              type="text"
                              value={playerName}
                              onChange={(e) => {
                                const val = e.target.value;
                                const updated = teams.map((t) => {
                                  if (t.id !== team.id) return t;
                                  const nextPlayers = [...t.players];
                                  nextPlayers[pIdx] = val;
                                  return { ...t, players: nextPlayers };
                                });
                                updateSportData(
                                  activeSport,
                                  (cur) => ({ ...cur, teams: updated }),
                                  true
                                );
                              }}
                              className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const updated = teams.map((t) => {
                                  if (t.id !== team.id) return t;
                                  return {
                                    ...t,
                                    players: t.players.filter((_, idx) => idx !== pIdx),
                                  };
                                });
                                updateSportData(
                                  activeSport,
                                  (cur) => ({ ...cur, teams: updated }),
                                  true
                                );
                                showToast("تم الحذف");
                              }}
                              className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50"
                              title="حذف"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <input
                          type="text"
                          value={newPlayerDrafts[team.id] || ""}
                          onChange={(e) =>
                            setNewPlayerDrafts({
                              ...newPlayerDrafts,
                              [team.id]: e.target.value,
                            })
                          }
                          placeholder="اسم جديد..."
                          className="flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const nameToAdd = (newPlayerDrafts[team.id] || "").trim();
                            if (!nameToAdd) return;
                            const updated = teams.map((t) =>
                              t.id === team.id
                                ? { ...t, players: [...t.players, nameToAdd] }
                                : t
                            );
                            updateSportData(
                              activeSport,
                              (cur) => ({ ...cur, teams: updated }),
                              true
                            );
                            setNewPlayerDrafts({ ...newPlayerDrafts, [team.id]: "" });
                            showToast("تمت الإضافة للفريق");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>إضافة</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-sm p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-slate-900">
                  بيانات دخول المشرف
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="البريد الإلكتروني"
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="كلمة المرور"
                    className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <button
                    onClick={() => {
                      setAdminCreds({
                        email: newEmail.trim(),
                        password: newPassword,
                      });
                      showToast("تم تحديث بيانات دخول المشرف");
                    }}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
                  >
                    حفظ بيانات الدخول
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer
          dir="ltr"
          className="mt-8 border-t border-blue-400/20 bg-slate-950/90 py-4 text-center backdrop-blur-md"
        >
          <p className="text-xs font-semibold tracking-wide text-slate-300">
            © 2026 <span className="font-extrabold text-white">Omar Abdulrahman Gouda</span> • Innovo School League
          </p>
        </footer>
      </div>

      {previewPosterModal && (
        <div
          onClick={() => setPreviewPosterModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-slate-900 p-4 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-amber-400">
                  {previewPosterModal.title}
                </h3>
                <p className="text-xs text-slate-300">{previewPosterModal.subtitle}</p>
              </div>
              <button
                onClick={() => setPreviewPosterModal(null)}
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 flex justify-center">
              <img
                src={previewPosterModal.poster}
                alt="بوستر رجل المباراة"
                className="max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <h3 className="text-base font-extrabold text-slate-900">
                  تسجيل دخول المشرف
                </h3>
              </div>
              <button
                onClick={() => setShowLoginModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleLogin} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@innovo.edu.eg"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">
                  كلمة المرور
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="flex items-center gap-1.5 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
              >
                دخول
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
