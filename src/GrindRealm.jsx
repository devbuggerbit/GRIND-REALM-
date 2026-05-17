/**
 * THE GRIND REALM - Gamified Productivity RPG
 * A full-stack ready React component with AI integration via Anthropic API
 * Features: Auth, Realms, Missions, XP System, Leaderboard, AI Mentor, Analytics
 */

import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const RANKS = [
  {
    name: "Broken",
    min: 0,
    max: 999,
    color: "#6b7280",
    glow: "#6b7280",
    icon: "💀",
  },
  {
    name: "Rising",
    min: 1000,
    max: 2999,
    color: "#3b82f6",
    glow: "#3b82f6",
    icon: "🔵",
  },
  {
    name: "Focused",
    min: 3000,
    max: 5999,
    color: "#8b5cf6",
    glow: "#8b5cf6",
    icon: "🔮",
  },
  {
    name: "Relentless",
    min: 6000,
    max: 9999,
    color: "#06b6d4",
    glow: "#06b6d4",
    icon: "⚡",
  },
  {
    name: "Dominator",
    min: 10000,
    max: 14999,
    color: "#f59e0b",
    glow: "#f59e0b",
    icon: "🔥",
  },
  {
    name: "Unstoppable",
    min: 15000,
    max: 19999,
    color: "#ef4444",
    glow: "#ef4444",
    icon: "💎",
  },
  {
    name: "Legend",
    min: 20000,
    max: Infinity,
    color: "#fbbf24",
    glow: "#fbbf24",
    icon: "👑",
  },
];

const REALMS = [
  {
    id: "scholar",
    name: "Scholar Realm",
    icon: "📚",
    color: "#8b5cf6",
    desc: "Mind, knowledge & learning",
    stat: "Intelligence",
  },
  {
    id: "athletic",
    name: "Athletic Realm",
    icon: "🏃",
    color: "#3b82f6",
    desc: "Speed, endurance & agility",
    stat: "Agility",
  },
  {
    id: "iron",
    name: "Iron Realm",
    icon: "🏋️",
    color: "#6366f1",
    desc: "Strength & physical dominance",
    stat: "Strength",
  },
  {
    id: "corporate",
    name: "Corporate Realm",
    icon: "💼",
    color: "#06b6d4",
    desc: "Career, skills & leadership",
    stat: "Influence",
  },
  {
    id: "mind",
    name: "Mind Realm",
    icon: "🧠",
    color: "#a855f7",
    desc: "Mental health & clarity",
    stat: "Focus",
  },
  {
    id: "creator",
    name: "Creator Realm",
    icon: "🎨",
    color: "#ec4899",
    desc: "Creativity, art & expression",
    stat: "Creativity",
  },
  {
    id: "discipline",
    name: "Discipline Realm",
    icon: "⚔️",
    color: "#f97316",
    desc: "Consistency & self-mastery",
    stat: "Discipline",
  },
  {
    id: "social",
    name: "Social Realm",
    icon: "🤝",
    color: "#22c55e",
    desc: "Connections & communication",
    stat: "Charisma",
  },
  {
    id: "wealth",
    name: "Wealth Realm",
    icon: "💰",
    color: "#eab308",
    desc: "Finance, income & investing",
    stat: "Prosperity",
  },
];

const DAILY_MISSIONS = [
  {
    id: 1,
    title: "Morning Workout",
    desc: "Complete 30 min of physical exercise",
    xp: 80,
    realm: "athletic",
    type: "mandatory",
    icon: "🏃",
  },
  {
    id: 2,
    title: "Deep Work Session",
    desc: "2 hours of focused, distraction-free work",
    xp: 100,
    realm: "corporate",
    type: "mandatory",
    icon: "💼",
  },
  {
    id: 3,
    title: "Read 20 Pages",
    desc: "Read from a book or educational content",
    xp: 60,
    realm: "scholar",
    type: "mandatory",
    icon: "📚",
  },
  {
    id: 4,
    title: "Meditate 10 Min",
    desc: "Mindfulness or breathing exercises",
    xp: 50,
    realm: "mind",
    type: "mandatory",
    icon: "🧘",
  },
  {
    id: 5,
    title: "Healthy Meal Prep",
    desc: "Cook or prepare a nutritious meal",
    xp: 60,
    realm: "iron",
    type: "mandatory",
    icon: "🥗",
  },
  {
    id: 6,
    title: "Cold Shower",
    desc: "End your shower with 60s cold water",
    xp: 50,
    realm: "discipline",
    type: "bonus",
    icon: "🚿",
  },
  {
    id: 7,
    title: "Journal Entry",
    desc: "Write your thoughts and goals for today",
    xp: 40,
    realm: "mind",
    type: "bonus",
    icon: "✍️",
  },
  {
    id: 8,
    title: "Network Outreach",
    desc: "Message or connect with one professional",
    xp: 60,
    realm: "social",
    type: "bonus",
    icon: "🤝",
  },
];

const LEADERBOARD_DATA = [
  {
    rank: 1,
    name: "ShadowGrinder_X",
    re: 24500,
    streak: 87,
    badge: "Legend",
    avatar: "SG",
  },
  {
    rank: 2,
    name: "IronMindAlpha",
    re: 22100,
    streak: 64,
    badge: "Legend",
    avatar: "IM",
  },
  {
    rank: 3,
    name: "VoidPulse99",
    re: 19800,
    streak: 51,
    badge: "Unstoppable",
    avatar: "VP",
  },
  {
    rank: 4,
    name: "QuantumRiser",
    re: 17200,
    streak: 43,
    badge: "Unstoppable",
    avatar: "QR",
  },
  {
    rank: 5,
    name: "GhostProtocol",
    re: 14900,
    streak: 39,
    badge: "Dominator",
    avatar: "GP",
  },
  {
    rank: 6,
    name: "NexusBlade",
    re: 13400,
    streak: 28,
    badge: "Dominator",
    avatar: "NB",
  },
  {
    rank: 7,
    name: "You",
    re: 8200,
    streak: 12,
    badge: "Relentless",
    avatar: "ME",
    isMe: true,
  },
];

const ACHIEVEMENTS = [
  {
    id: 1,
    name: "First Blood",
    desc: "Complete your first mission",
    icon: "🗡️",
    earned: true,
  },
  { id: 2, name: "Iron Will", desc: "7-day streak", icon: "🔥", earned: true },
  {
    id: 3,
    name: "Scholar",
    desc: "Read 10 books this year",
    icon: "📚",
    earned: false,
  },
  {
    id: 4,
    name: "Awakened",
    desc: "Reach Focused rank",
    icon: "🔮",
    earned: true,
  },
  {
    id: 5,
    name: "Unstoppable",
    desc: "100-day streak",
    icon: "💎",
    earned: false,
  },
  {
    id: 6,
    name: "Realm Walker",
    desc: "Level up in all 9 realms",
    icon: "🌐",
    earned: false,
  },
];

const WEEKLY_CHART = [
  { day: "Mon", re: 420 },
  { day: "Tue", re: 380 },
  { day: "Wed", re: 500 },
  { day: "Thu", re: 460 },
  { day: "Fri", re: 350 },
  { day: "Sat", re: 480 },
  { day: "Sun", re: 210 },
];

const MOTIVATIONAL_QUOTES = [
  "The grind never lies. Every rep counts.",
  "Your future self is watching. Don't disappoint them.",
  "Discipline is just choosing what you want most over what you want now.",
  "Pain is temporary. Rank is permanent.",
  "The weak rest. The strong reload.",
];

// ─── UTILITY FUNCTIONS ───────────────────────────────────────────────────────

const getRank = (re) =>
  RANKS.find((r) => re >= r.min && re <= r.max) || RANKS[0];
const getRankProgress = (re) => {
  const rank = getRank(re);
  if (rank.max === Infinity) return 100;
  return Math.round(((re - rank.min) / (rank.max - rank.min)) * 100);
};
const getRealmLevel = (xp) => Math.floor(xp / 500) + 1;
const getRealmProgress = (xp) => ((xp % 500) / 500) * 100;

// ─── INITIAL STATE ────────────────────────────────────────────────────────────

const INIT_USER = {
  name: "GrindSeeker",
  avatar: "GS",
  re: 8200,
  streak: 12,
  totalMissions: 147,
  realmXP: {
    scholar: 1200,
    athletic: 900,
    iron: 750,
    corporate: 1100,
    mind: 650,
    creator: 400,
    discipline: 1350,
    social: 300,
    wealth: 550,
  },
};

const INIT_MISSIONS = DAILY_MISSIONS.map((m) => ({
  ...m,
  completed: false,
  proofUploaded: false,
}));

// ─── STYLED COMPONENTS (Inline CSS approach for single-file) ─────────────────

const css = {
  app: {
    minHeight: "100vh",
    background: "#050508",
    color: "#e2e8f0",
    fontFamily: "'Space Grotesk', 'Rajdhani', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  neonText: (color) => ({ color, textShadow: `0 0 20px ${color}88` }),
  glowBorder: (color) => ({
    border: `1px solid ${color}44`,
    boxShadow: `0 0 20px ${color}22, inset 0 0 20px ${color}08`,
  }),
  card: {
    background: "rgba(13,13,25,0.85)",
    border: "1px solid rgba(139,92,246,0.2)",
    borderRadius: "16px",
    padding: "20px",
    backdropFilter: "blur(12px)",
  },
  xpBar: (pct, color) => ({
    width: `${pct}%`,
    height: "100%",
    background: `linear-gradient(90deg, ${color}88, ${color})`,
    borderRadius: "4px",
    transition: "width 1s ease",
    boxShadow: `0 0 12px ${color}66`,
  }),
};

// ─── SUBCOMPONENTS ────────────────────────────────────────────────────────────

/** Animated background grid */
function BgGrid() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
          linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)
        `,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-30%",
          left: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

/** XP Progress Bar */
function XPBar({ pct, color = "#8b5cf6", height = 8, showLabel = false }) {
  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          height,
          background: "rgba(255,255,255,0.06)",
          borderRadius: "4px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div style={css.xpBar(Math.min(pct, 100), color)} />
      </div>
      {showLabel && (
        <span
          style={{
            position: "absolute",
            right: 0,
            top: "-18px",
            fontSize: "11px",
            color: "#94a3b8",
          }}
        >
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}

/** Rank Badge */
function RankBadge({ re, size = "sm" }) {
  const rank = getRank(re);
  const big = size === "lg";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: big ? "8px 16px" : "4px 10px",
        borderRadius: "20px",
        background: `${rank.color}15`,
        border: `1px solid ${rank.color}44`,
        fontSize: big ? "16px" : "12px",
        fontWeight: 700,
        color: rank.color,
        textShadow: `0 0 12px ${rank.color}88`,
        letterSpacing: "0.05em",
      }}
    >
      <span>{rank.icon}</span>
      <span>{rank.name.toUpperCase()}</span>
    </div>
  );
}

/** Stat Card */
function StatCard({ label, value, icon, color = "#8b5cf6", sub }) {
  return (
    <div
      style={{
        ...css.card,
        ...css.glowBorder(color),
        textAlign: "center",
        flex: 1,
        minWidth: "120px",
      }}
    >
      <div style={{ fontSize: "24px", marginBottom: "6px" }}>{icon}</div>
      <div
        style={{
          fontSize: "28px",
          fontWeight: 800,
          ...css.neonText(color),
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: "11px",
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          marginTop: "2px",
        }}
      >
        {label}
      </div>
      {sub && (
        <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
          {sub}
        </div>
      )}
    </div>
  );
}

/** Mission Card */
function MissionCard({ mission, onComplete, onUploadProof }) {
  const [animating, setAnimating] = useState(false);
  const realmColor =
    REALMS.find((r) => r.id === mission.realm)?.color || "#8b5cf6";

  const handleComplete = () => {
    if (mission.completed) return;
    setAnimating(true);
    setTimeout(() => {
      setAnimating(false);
      onComplete(mission.id);
    }, 600);
  };

  return (
    <div
      style={{
        ...css.card,
        border: mission.completed
          ? `1px solid ${realmColor}66`
          : "1px solid rgba(255,255,255,0.06)",
        background: mission.completed
          ? `linear-gradient(135deg, rgba(13,13,25,0.9), ${realmColor}0a)`
          : "rgba(13,13,25,0.7)",
        transition: "all 0.3s ease",
        transform: animating ? "scale(0.97)" : "scale(1)",
        opacity: mission.completed ? 0.85 : 1,
        cursor: mission.completed ? "default" : "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Type badge */}
      <div
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          fontSize: "10px",
          padding: "2px 8px",
          borderRadius: "10px",
          background:
            mission.type === "mandatory"
              ? "rgba(239,68,68,0.15)"
              : "rgba(234,179,8,0.15)",
          color: mission.type === "mandatory" ? "#ef4444" : "#eab308",
          border: `1px solid ${mission.type === "mandatory" ? "#ef444433" : "#eab30833"}`,
          fontWeight: 700,
          letterSpacing: "0.05em",
        }}
      >
        {mission.type === "mandatory" ? "MANDATORY" : "BONUS"}
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            flexShrink: 0,
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${realmColor}18`,
            border: `1px solid ${realmColor}33`,
            fontSize: "22px",
          }}
        >
          {mission.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: "15px",
              marginBottom: "3px",
              color: mission.completed ? realmColor : "#e2e8f0",
            }}
          >
            {mission.completed && "✓ "}
            {mission.title}
          </div>
          <div
            style={{ fontSize: "12px", color: "#64748b", marginBottom: "10px" }}
          >
            {mission.desc}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "#fbbf24",
                textShadow: "0 0 8px #fbbf2466",
              }}
            >
              +{mission.xp} RE
            </span>
            <span
              style={{
                fontSize: "10px",
                padding: "2px 8px",
                borderRadius: "10px",
                background: `${realmColor}18`,
                color: realmColor,
              }}
            >
              {REALMS.find((r) => r.id === mission.realm)?.name}
            </span>
          </div>
        </div>
      </div>

      {!mission.completed && (
        <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
          <button
            onClick={() => onUploadProof(mission.id)}
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#94a3b8",
              fontSize: "12px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            📎 Upload Proof
          </button>
          <button
            onClick={handleComplete}
            style={{
              flex: 2,
              padding: "8px",
              borderRadius: "8px",
              background: `linear-gradient(135deg, ${realmColor}33, ${realmColor}22)`,
              border: `1px solid ${realmColor}44`,
              color: realmColor,
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            ⚡ Mark Complete
          </button>
        </div>
      )}
    </div>
  );
}

/** Realm Card */
function RealmCard({ realm, xp, onClick }) {
  const level = getRealmLevel(xp);
  const progress = getRealmProgress(xp);
  return (
    <div
      onClick={onClick}
      style={{
        ...css.card,
        cursor: "pointer",
        transition: "all 0.25s ease",
        border: `1px solid ${realm.color}33`,
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.border = `1px solid ${realm.color}77`;
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = `0 8px 32px ${realm.color}22`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.border = `1px solid ${realm.color}33`;
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: "80px",
          height: "80px",
          background: `radial-gradient(circle at top right, ${realm.color}15, transparent 70%)`,
        }}
      />
      <div style={{ fontSize: "28px", marginBottom: "8px" }}>{realm.icon}</div>
      <div
        style={{
          fontWeight: 700,
          fontSize: "14px",
          color: "#e2e8f0",
          marginBottom: "2px",
        }}
      >
        {realm.name}
      </div>
      <div style={{ fontSize: "11px", color: "#475569", marginBottom: "12px" }}>
        {realm.desc}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "6px",
        }}
      >
        <span style={{ fontSize: "11px", color: realm.color, fontWeight: 700 }}>
          LVL {level}
        </span>
        <span style={{ fontSize: "11px", color: "#475569" }}>{xp} XP</span>
      </div>
      <XPBar pct={progress} color={realm.color} />
      <div
        style={{
          marginTop: "10px",
          fontSize: "11px",
          color: "#475569",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{realm.stat}</span>
        <span>{Math.round(progress)}%</span>
      </div>
    </div>
  );
}

/** Weekly Chart (custom, no recharts dependency) */
function WeeklyChart({ data }) {
  const max = Math.max(...data.map((d) => d.re));
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "8px",
        height: "80px",
        padding: "0 4px",
      }}
    >
      {data.map((d, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
            height: "100%",
          }}
        >
          <div
            style={{
              flex: 1,
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${(d.re / max) * 100}%`,
                background:
                  i === 6
                    ? "linear-gradient(180deg, #8b5cf6, #6d28d9)"
                    : "linear-gradient(180deg, #3730a3, #1e1b4b)",
                borderRadius: "4px 4px 0 0",
                boxShadow: i === 6 ? "0 0 12px #8b5cf666" : "none",
                transition: "height 0.8s ease",
                position: "relative",
              }}
            >
              {i === 6 && (
                <div
                  style={{
                    position: "absolute",
                    top: "-20px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: "10px",
                    color: "#8b5cf6",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  {d.re}
                </div>
              )}
            </div>
          </div>
          <span style={{ fontSize: "10px", color: "#475569" }}>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

/** AI Chat Message */
function ChatMessage({ msg }) {
  const isAI = msg.role === "assistant";
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        flexDirection: isAI ? "row" : "row-reverse",
        marginBottom: "12px",
      }}
    >
      {isAI && (
        <div
          style={{
            width: "32px",
            height: "32px",
            flexShrink: 0,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            flexShrink: 0,
          }}
        >
          🤖
        </div>
      )}
      <div
        style={{
          maxWidth: "80%",
          background: isAI ? "rgba(139,92,246,0.12)" : "rgba(6,182,212,0.1)",
          border: isAI
            ? "1px solid rgba(139,92,246,0.25)"
            : "1px solid rgba(6,182,212,0.2)",
          borderRadius: isAI ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
          padding: "10px 14px",
          fontSize: "13px",
          color: "#cbd5e1",
          lineHeight: "1.6",
          whiteSpace: "pre-wrap",
        }}
      >
        {msg.content}
        {msg.loading && <span style={{ opacity: 0.5 }}>▌</span>}
      </div>
    </div>
  );
}

/** Notification Toast */
function Toast({ toasts, removeToast }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: "rgba(13,13,25,0.95)",
            border: `1px solid ${t.color || "#8b5cf6"}55`,
            borderRadius: "12px",
            padding: "12px 16px",
            boxShadow: `0 4px 24px ${t.color || "#8b5cf6"}33`,
            display: "flex",
            alignItems: "center",
            gap: "10px",
            animation: "slideIn 0.3s ease",
            minWidth: "260px",
          }}
        >
          <span style={{ fontSize: "20px" }}>{t.icon}</span>
          <div>
            <div
              style={{
                fontWeight: 700,
                fontSize: "13px",
                color: t.color || "#8b5cf6",
              }}
            >
              {t.title}
            </div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>{t.msg}</div>
          </div>
          <button
            onClick={() => removeToast(t.id)}
            style={{
              marginLeft: "auto",
              background: "none",
              border: "none",
              color: "#475569",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── SCREENS ──────────────────────────────────────────────────────────────────

/** AUTH SCREEN */
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("🔥");
  const avatars = ["🔥", "⚡", "💀", "🔮", "👑", "🌑", "🎯", "🛡️", "⚔️"];

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(139,92,246,0.2)",
    color: "#e2e8f0",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <BgGrid />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "420px",
          ...css.card,
          ...css.glowBorder("#8b5cf6"),
          padding: "40px",
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>⚔️</div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 900,
              letterSpacing: "0.05em",
              background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            THE GRIND REALM
          </div>
          <div
            style={{
              fontSize: "12px",
              color: "#475569",
              letterSpacing: "0.2em",
              marginTop: "4px",
            }}
          >
            REAL LIFE RPG SYSTEM
          </div>
        </div>

        {/* Mode toggle */}
        <div
          style={{
            display: "flex",
            background: "rgba(0,0,0,0.3)",
            borderRadius: "10px",
            padding: "3px",
            marginBottom: "24px",
          }}
        >
          {["login", "signup"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "8px",
                border: "none",
                background: mode === m ? "rgba(139,92,246,0.3)" : "transparent",
                color: mode === m ? "#c4b5fd" : "#475569",
                cursor: "pointer",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "0.05em",
                fontFamily: "inherit",
                transition: "all 0.2s",
              }}
            >
              {m === "login" ? "ENTER REALM" : "JOIN REALM"}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {mode === "signup" && (
            <>
              <input
                style={inputStyle}
                placeholder="Choose your Realm Name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#475569",
                    marginBottom: "8px",
                    letterSpacing: "0.1em",
                  }}
                >
                  SELECT AVATAR
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {avatars.map((a) => (
                    <button
                      key={a}
                      onClick={() => setAvatar(a)}
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "10px",
                        border: "none",
                        background:
                          avatar === a
                            ? "rgba(139,92,246,0.3)"
                            : "rgba(255,255,255,0.04)",
                        fontSize: "22px",
                        cursor: "pointer",
                        outline: avatar === a ? "2px solid #8b5cf6" : "none",
                        transition: "all 0.15s",
                      }}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
          <input
            style={inputStyle}
            placeholder="Email address..."
            type="email"
          />
          <input style={inputStyle} placeholder="Password..." type="password" />

          <button
            onClick={() => onLogin({ name: name || "GrindSeeker", avatar })}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
              color: "#fff",
              fontWeight: 800,
              fontSize: "15px",
              letterSpacing: "0.1em",
              fontFamily: "inherit",
              boxShadow: "0 4px 24px rgba(139,92,246,0.4)",
              transition: "all 0.2s",
            }}
          >
            ⚡ {mode === "login" ? "ENTER THE REALM" : "BEGIN YOUR GRIND"}
          </button>

          <button
            style={{
              padding: "12px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#94a3b8",
              cursor: "pointer",
              fontSize: "13px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontFamily: "inherit",
            }}
          >
            <span>G</span> Continue with Google
          </button>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "11px",
            color: "#374151",
          }}
        >
          Over 12,400 grinders are leveling up right now
        </div>
      </div>
    </div>
  );
}

/** DASHBOARD SCREEN */
function DashboardScreen({ user, missions, onCompleteTask, addToast }) {
  const rank = getRank(user.re);
  const rankPct = getRankProgress(user.re);
  const completedToday = missions.filter((m) => m.completed).length;
  const totalRE = missions
    .filter((m) => m.completed)
    .reduce((sum, m) => sum + m.xp, 0);
  const quoteIdx =
    Math.floor(Date.now() / 86400000) % MOTIVATIONAL_QUOTES.length;

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      {/* Hero / Rank Section */}
      <div
        style={{
          ...css.card,
          background: `linear-gradient(135deg, rgba(13,13,25,0.9), rgba(109,40,217,0.1))`,
          border: `1px solid ${rank.color}33`,
          marginBottom: "20px",
          padding: "24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: "200px",
            background: `radial-gradient(ellipse at right, ${rank.color}12, transparent 70%)`,
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "16px",
              background: `linear-gradient(135deg, ${rank.color}33, ${rank.color}11)`,
              border: `2px solid ${rank.color}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              boxShadow: `0 0 20px ${rank.color}33`,
            }}
          >
            {rank.icon}
          </div>
          <div>
            <div
              style={{ fontSize: "22px", fontWeight: 800, color: "#e2e8f0" }}
            >
              {user.name}
            </div>
            <RankBadge re={user.re} />
          </div>
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div
              style={{
                fontSize: "28px",
                fontWeight: 900,
                ...css.neonText("#fbbf24"),
              }}
            >
              {user.re.toLocaleString()}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "#475569",
                letterSpacing: "0.1em",
              }}
            >
              REALM ENERGY
            </div>
          </div>
        </div>

        {/* Rank Progress */}
        <div style={{ marginBottom: "8px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "11px",
              color: "#475569",
              marginBottom: "6px",
            }}
          >
            <span>{rank.name.toUpperCase()} RANK</span>
            <span>
              {rankPct}% to {RANKS[RANKS.indexOf(rank) + 1]?.name || "MAX"}
            </span>
          </div>
          <XPBar pct={rankPct} color={rank.color} height={10} />
        </div>

        {/* Motivational Quote */}
        <div
          style={{
            marginTop: "16px",
            padding: "12px 16px",
            borderRadius: "10px",
            background: "rgba(0,0,0,0.3)",
            borderLeft: "3px solid #8b5cf6",
            fontSize: "13px",
            color: "#94a3b8",
            fontStyle: "italic",
          }}
        >
          "{MOTIVATIONAL_QUOTES[quoteIdx]}"
        </div>
      </div>

      {/* Stats Row */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <StatCard
          label="Today's RE"
          value={`+${totalRE}`}
          icon="⚡"
          color="#fbbf24"
          sub="earned today"
        />
        <StatCard
          label="Streak"
          value={`${user.streak}d`}
          icon="🔥"
          color="#ef4444"
          sub="days in a row"
        />
        <StatCard
          label="Missions"
          value={`${completedToday}/${missions.length}`}
          icon="✅"
          color="#22c55e"
          sub="completed"
        />
        <StatCard
          label="Total RE"
          value={user.re.toLocaleString()}
          icon="💎"
          color="#8b5cf6"
          sub="all time"
        />
      </div>

      {/* Weekly Progress Chart */}
      <div style={{ ...css.card, marginBottom: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: "14px" }}>
            WEEKLY RE EARNED
          </div>
          <div style={{ fontSize: "12px", color: "#475569" }}>This Week</div>
        </div>
        <WeeklyChart data={WEEKLY_CHART} />
      </div>

      {/* Daily Missions */}
      <div style={{ marginBottom: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: "14px" }}>
            ⚔️ TODAY'S MISSIONS
          </div>
          <div
            style={{
              fontSize: "12px",
              padding: "4px 12px",
              borderRadius: "20px",
              background: "rgba(34,197,94,0.1)",
              color: "#22c55e",
              border: "1px solid rgba(34,197,94,0.2)",
            }}
          >
            {completedToday}/{missions.length} Complete
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gap: "10px",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          }}
        >
          {missions.map((mission) => (
            <MissionCard
              key={mission.id}
              mission={mission}
              onComplete={onCompleteTask}
              onUploadProof={(id) =>
                addToast({
                  icon: "📎",
                  title: "Proof Submitted",
                  msg: "AI is analyzing your submission...",
                  color: "#06b6d4",
                })
              }
            />
          ))}
        </div>
      </div>

      {/* Realm Overview */}
      <div>
        <div
          style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px" }}
        >
          🌐 YOUR REALMS
        </div>
        <div
          style={{
            display: "grid",
            gap: "10px",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          }}
        >
          {REALMS.map((realm) => (
            <RealmCard
              key={realm.id}
              realm={realm}
              xp={user.realmXP[realm.id] || 0}
              onClick={() => {}}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** LEADERBOARD SCREEN */
function LeaderboardScreen() {
  const [tab, setTab] = useState("global");

  const tabs = ["global", "weekly", "realm", "friends"];
  const tabColors = {
    global: "#8b5cf6",
    weekly: "#06b6d4",
    realm: "#f59e0b",
    friends: "#22c55e",
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <div style={{ fontWeight: 900, fontSize: "22px", marginBottom: "6px" }}>
        🏆 <span style={css.neonText("#fbbf24")}>LEADERBOARD</span>
      </div>
      <div style={{ fontSize: "13px", color: "#475569", marginBottom: "20px" }}>
        Compete with grinders worldwide
      </div>

      {/* Tab Navigation */}
      <div
        style={{
          display: "flex",
          gap: "4px",
          background: "rgba(0,0,0,0.3)",
          borderRadius: "10px",
          padding: "4px",
          marginBottom: "20px",
        }}
      >
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: "8px 4px",
              borderRadius: "8px",
              border: "none",
              background: tab === t ? `${tabColors[t]}22` : "transparent",
              color: tab === t ? tabColors[t] : "#475569",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "11px",
              letterSpacing: "0.05em",
              fontFamily: "inherit",
              textTransform: "uppercase",
              transition: "all 0.2s",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Leaderboard entries */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {LEADERBOARD_DATA.map((entry, i) => {
          const rankData = RANKS.find((r) => r.name === entry.badge);
          const isTop3 = entry.rank <= 3;
          const medals = ["🥇", "🥈", "🥉"];
          return (
            <div
              key={entry.rank}
              style={{
                ...css.card,
                border: entry.isMe
                  ? "1px solid #06b6d477"
                  : isTop3
                    ? `1px solid ${rankData?.color}44`
                    : "1px solid rgba(255,255,255,0.06)",
                background: entry.isMe
                  ? "rgba(6,182,212,0.06)"
                  : isTop3
                    ? `rgba(13,13,25,0.9)`
                    : "rgba(13,13,25,0.7)",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "14px 18px",
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  width: "32px",
                  textAlign: "center",
                  fontSize: isTop3 ? "22px" : "16px",
                  fontWeight: 700,
                  color: isTop3 ? "#fbbf24" : "#475569",
                }}
              >
                {isTop3 ? medals[i] : `#${entry.rank}`}
              </div>

              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: entry.isMe
                    ? "linear-gradient(135deg, #06b6d4, #0891b2)"
                    : `linear-gradient(135deg, ${rankData?.color}66, ${rankData?.color}33)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#fff",
                  flexShrink: 0,
                }}
              >
                {entry.avatar}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "14px",
                    color: entry.isMe ? "#06b6d4" : "#e2e8f0",
                  }}
                >
                  {entry.name} {entry.isMe && "(You)"}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#475569",
                    display: "flex",
                    gap: "10px",
                    marginTop: "2px",
                  }}
                >
                  <span>🔥 {entry.streak}d streak</span>
                  <span style={{ color: rankData?.color }}>{entry.badge}</span>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: isTop3 ? "#fbbf24" : "#94a3b8",
                    textShadow: isTop3 ? "0 0 12px #fbbf2444" : "none",
                  }}
                >
                  {entry.re.toLocaleString()}
                </div>
                <div style={{ fontSize: "10px", color: "#374151" }}>
                  REALM ENERGY
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** AI MENTOR SCREEN */
function AIMentorScreen({ user }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Greetings, ${user.name}. I am NEXUS — your AI mentor in The Grind Realm.\n\nI've analyzed your performance. You're currently at the Relentless rank with a 12-day streak. Your Discipline and Scholar realms are your strongest.\n\nHow can I help you level up today?`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const SYSTEM_PROMPT = `You are NEXUS, an elite AI mentor inside "The Grind Realm" — a real-life RPG productivity system. You speak like a futuristic RPG mentor: direct, motivating, slightly dramatic, but deeply insightful. Use gaming metaphors naturally.

User stats: Name: ${user.name}, Rank: ${getRank(user.re).name}, RE: ${user.re}, Streak: ${user.streak} days, Total Missions: ${user.totalMissions}.

Your role:
- Analyze their productivity and give specific, actionable advice
- Motivate them with intensity and belief
- Reference their realm progress (Scholar, Athletic, Iron, Corporate, Mind, Creator, Discipline, Social, Wealth)
- Give tactical daily plans
- Warn about anti-cheat: all tasks need photo/video proof
- Keep responses concise (2-4 paragraphs max)
- Use occasional RPG terminology naturally`;

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const loadingMsg = { role: "assistant", content: "", loading: true };
    setMessages((prev) => [...prev, loadingMsg]);

    try {
      const response = await fetch(
        `/gemini/v1beta/models/gemini-2.0-flash:generateContent?key=${import.meta.env.VITE_GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
            "anthropic-version": "2023-06-01",
            "anthropic-dangerous-direct-browser-access": "true",
          },
          body: JSON.stringify({
            model: "claude-sonnet-4-5",
            contents: [
              { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
              ...newMessages.map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.content }],
              })),
            ],
          }),
        },
      );
      const data = await response.json();
      const reply =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Connection to the Realm disrupted. Try again, Grinder.";
      setMessages((prev) => [
        ...prev.slice(0, -1),
        { role: "assistant", content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content:
            "⚠️ Signal lost. The Realm is experiencing interference. Check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const quickPrompts = [
    "What should I focus on today?",
    "Analyze my weakest realm",
    "Give me a 7-day challenge",
    "How do I break my plateau?",
  ];

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "700px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 140px)",
      }}
    >
      {/* Header */}
      <div
        style={{
          ...css.card,
          marginBottom: "16px",
          padding: "16px 20px",
          background:
            "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(6,182,212,0.06))",
          border: "1px solid rgba(139,92,246,0.3)",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            boxShadow: "0 0 20px rgba(139,92,246,0.4)",
          }}
        >
          🤖
        </div>
        <div>
          <div
            style={{
              fontWeight: 800,
              fontSize: "16px",
              ...css.neonText("#8b5cf6"),
            }}
          >
            NEXUS AI MENTOR
          </div>
          <div style={{ fontSize: "12px", color: "#475569" }}>
            Powered by Claude · Always online
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            fontSize: "12px",
            color: "#22c55e",
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px #22c55e",
            }}
          />
          ONLINE
        </div>
      </div>

      {/* Quick prompts */}
      <div
        style={{
          display: "flex",
          gap: "6px",
          marginBottom: "14px",
          flexWrap: "wrap",
        }}
      >
        {quickPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => {
              setInput(p);
            }}
            style={{
              padding: "6px 12px",
              borderRadius: "20px",
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.2)",
              color: "#a78bfa",
              fontSize: "12px",
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.2s",
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          marginBottom: "14px",
          ...css.card,
          padding: "16px",
        }}
      >
        {messages.map((msg, i) => (
          <ChatMessage key={i} msg={msg} />
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask your AI mentor anything..."
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(139,92,246,0.25)",
            color: "#e2e8f0",
            fontSize: "14px",
            outline: "none",
            fontFamily: "inherit",
          }}
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          style={{
            padding: "12px 20px",
            borderRadius: "12px",
            border: "none",
            background: loading
              ? "rgba(139,92,246,0.2)"
              : "linear-gradient(135deg, #8b5cf6, #6d28d9)",
            color: "#fff",
            fontWeight: 700,
            cursor: loading ? "default" : "pointer",
            fontSize: "16px",
            transition: "all 0.2s",
            boxShadow: loading ? "none" : "0 4px 16px rgba(139,92,246,0.4)",
          }}
        >
          {loading ? "⟳" : "⚡"}
        </button>
      </div>
    </div>
  );
}

/** ANALYTICS SCREEN */
function AnalyticsScreen({ user }) {
  const totalXP = Object.values(user.realmXP).reduce((a, b) => a + b, 0);
  const consistencyScore = Math.round((user.streak / 30) * 100);

  const realmsSorted = REALMS.map((r) => ({
    ...r,
    xp: user.realmXP[r.id] || 0,
  })).sort((a, b) => b.xp - a.xp);

  const maxXP = Math.max(...realmsSorted.map((r) => r.xp));

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ fontWeight: 900, fontSize: "22px", marginBottom: "6px" }}>
        📊 <span style={css.neonText("#06b6d4")}>ANALYTICS</span>
      </div>
      <div style={{ fontSize: "13px", color: "#475569", marginBottom: "20px" }}>
        Deep dive into your performance data
      </div>

      {/* Summary cards */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <StatCard
          label="Total XP"
          value={totalXP.toLocaleString()}
          icon="⭐"
          color="#fbbf24"
        />
        <StatCard
          label="Consistency"
          value={`${consistencyScore}%`}
          icon="📈"
          color="#22c55e"
        />
        <StatCard
          label="Missions Done"
          value={user.totalMissions}
          icon="🎯"
          color="#8b5cf6"
        />
        <StatCard label="Avg Daily RE" value="380" icon="⚡" color="#06b6d4" />
      </div>

      {/* Realm Performance */}
      <div style={{ ...css.card, marginBottom: "20px" }}>
        <div
          style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px" }}
        >
          REALM PERFORMANCE OVERVIEW
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {realmsSorted.map((realm) => (
            <div
              key={realm.id}
              style={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              <div
                style={{ width: "24px", textAlign: "center", fontSize: "16px" }}
              >
                {realm.icon}
              </div>
              <div
                style={{ width: "120px", fontSize: "12px", color: "#94a3b8" }}
              >
                {realm.name}
              </div>
              <div style={{ flex: 1 }}>
                <XPBar
                  pct={(realm.xp / maxXP) * 100}
                  color={realm.color}
                  height={8}
                />
              </div>
              <div
                style={{
                  width: "60px",
                  textAlign: "right",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: realm.color,
                }}
              >
                {realm.xp} XP
              </div>
              <div
                style={{
                  width: "40px",
                  textAlign: "right",
                  fontSize: "11px",
                  color: "#475569",
                }}
              >
                Lv{getRealmLevel(realm.xp)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div style={{ ...css.card }}>
        <div
          style={{ fontWeight: 700, fontSize: "14px", marginBottom: "16px" }}
        >
          🏅 ACHIEVEMENTS
        </div>
        <div
          style={{
            display: "grid",
            gap: "10px",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          }}
        >
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: ach.earned
                  ? "rgba(251,191,36,0.08)"
                  : "rgba(255,255,255,0.02)",
                border: `1px solid ${ach.earned ? "#fbbf2433" : "rgba(255,255,255,0.05)"}`,
                display: "flex",
                alignItems: "center",
                gap: "12px",
                opacity: ach.earned ? 1 : 0.5,
                transition: "all 0.2s",
              }}
            >
              <div
                style={{
                  fontSize: "24px",
                  filter: ach.earned ? "none" : "grayscale(1)",
                }}
              >
                {ach.icon}
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "13px",
                    color: ach.earned ? "#fbbf24" : "#475569",
                  }}
                >
                  {ach.name}
                </div>
                <div style={{ fontSize: "11px", color: "#374151" }}>
                  {ach.desc}
                </div>
              </div>
              {ach.earned && (
                <div
                  style={{
                    marginLeft: "auto",
                    fontSize: "10px",
                    color: "#22c55e",
                    fontWeight: 700,
                  }}
                >
                  ✓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** REALMS SCREEN */
function RealmsScreen({ user }) {
  const [selected, setSelected] = useState(null);
  const realm = selected ? REALMS.find((r) => r.id === selected) : null;
  const xp = selected ? user.realmXP[selected] || 0 : 0;

  if (selected && realm) {
    const level = getRealmLevel(xp);
    const progress = getRealmProgress(xp);
    const nextLevel = level * 500 - xp;

    return (
      <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
        <button
          onClick={() => setSelected(null)}
          style={{
            background: "none",
            border: "none",
            color: "#8b5cf6",
            cursor: "pointer",
            fontSize: "14px",
            marginBottom: "16px",
            fontFamily: "inherit",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          ← Back to Realms
        </button>

        <div
          style={{
            ...css.card,
            background: `linear-gradient(135deg, rgba(13,13,25,0.9), ${realm.color}12)`,
            border: `1px solid ${realm.color}44`,
            marginBottom: "20px",
            padding: "28px",
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>
            {realm.icon}
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 900,
              color: realm.color,
              marginBottom: "6px",
            }}
          >
            {realm.name}
          </div>
          <div
            style={{ fontSize: "14px", color: "#64748b", marginBottom: "20px" }}
          >
            {realm.desc}
          </div>

          <div
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "20px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 900,
                  color: realm.color,
                }}
              >
                {level}
              </div>
              <div style={{ fontSize: "11px", color: "#475569" }}>LEVEL</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: "28px", fontWeight: 900, color: "#fbbf24" }}
              >
                {xp}
              </div>
              <div style={{ fontSize: "11px", color: "#475569" }}>TOTAL XP</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div
                style={{ fontSize: "28px", fontWeight: 900, color: "#22c55e" }}
              >
                {nextLevel}
              </div>
              <div style={{ fontSize: "11px", color: "#475569" }}>
                XP TO NEXT LVL
              </div>
            </div>
          </div>

          <div style={{ marginBottom: "8px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "12px",
                color: "#475569",
                marginBottom: "6px",
              }}
            >
              <span>Level {level}</span>
              <span>Level {level + 1}</span>
            </div>
            <XPBar pct={progress} color={realm.color} height={12} />
          </div>
        </div>

        {/* Realm-specific missions */}
        <div style={{ ...css.card }}>
          <div
            style={{ fontWeight: 700, fontSize: "14px", marginBottom: "14px" }}
          >
            AVAILABLE MISSIONS
          </div>
          {DAILY_MISSIONS.filter((m) => m.realm === selected).map((m) => (
            <div
              key={m.id}
              style={{
                padding: "12px",
                borderRadius: "10px",
                marginBottom: "8px",
                background: `${realm.color}0a`,
                border: `1px solid ${realm.color}22`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span style={{ fontSize: "20px" }}>{m.icon}</span>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600 }}>
                    {m.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "#475569" }}>
                    {m.desc}
                  </div>
                </div>
              </div>
              <div
                style={{ fontSize: "14px", fontWeight: 700, color: "#fbbf24" }}
              >
                +{m.xp} RE
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <div style={{ fontWeight: 900, fontSize: "22px", marginBottom: "6px" }}>
        🌐 <span style={css.neonText("#8b5cf6")}>REALMS</span>
      </div>
      <div style={{ fontSize: "13px", color: "#475569", marginBottom: "20px" }}>
        Master all 9 realms to become a Legend
      </div>
      <div
        style={{
          display: "grid",
          gap: "12px",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
        }}
      >
        {REALMS.map((realm) => (
          <RealmCard
            key={realm.id}
            realm={realm}
            xp={user.realmXP[realm.id] || 0}
            onClick={() => setSelected(realm.id)}
          />
        ))}
      </div>
    </div>
  );
}

/** ANTI-CHEAT UPLOAD MODAL */
function AntiCheatModal({ onClose }) {
  const [stage, setStage] = useState("upload"); // upload | analyzing | result
  const [result, setResult] = useState(null);

  const simulate = () => {
    setStage("analyzing");
    setTimeout(() => {
      const passed = Math.random() > 0.2;
      setResult(passed ? "approved" : "flagged");
      setStage("result");
    }, 2000);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "20px",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          ...css.card,
          maxWidth: "420px",
          width: "100%",
          border: "1px solid rgba(139,92,246,0.4)",
          boxShadow: "0 0 60px rgba(139,92,246,0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: "16px" }}>
            🛡️ ANTI-CHEAT VERIFICATION
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#475569",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            ×
          </button>
        </div>

        {stage === "upload" && (
          <>
            <div
              style={{
                border: "2px dashed rgba(139,92,246,0.3)",
                borderRadius: "12px",
                padding: "32px",
                textAlign: "center",
                marginBottom: "16px",
                background: "rgba(139,92,246,0.04)",
              }}
            >
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>📎</div>
              <div
                style={{
                  fontSize: "14px",
                  color: "#94a3b8",
                  marginBottom: "6px",
                }}
              >
                Upload proof of task completion
              </div>
              <div style={{ fontSize: "12px", color: "#475569" }}>
                Photos, videos, or screenshots accepted
              </div>
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "#475569",
                padding: "10px",
                background: "rgba(239,68,68,0.06)",
                borderRadius: "8px",
                border: "1px solid rgba(239,68,68,0.15)",
                marginBottom: "14px",
              }}
            >
              ⚠️ AI will analyze your upload for authenticity. Fake or duplicate
              content will result in -300 RE penalty.
            </div>
            <button
              onClick={simulate}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                color: "#fff",
                fontWeight: 700,
                fontSize: "14px",
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              🔍 Submit for AI Verification
            </button>
          </>
        )}

        {stage === "analyzing" && (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div
              style={{
                fontSize: "40px",
                marginBottom: "16px",
                animation: "spin 1s linear infinite",
              }}
            >
              🤖
            </div>
            <div
              style={{
                fontSize: "16px",
                fontWeight: 700,
                marginBottom: "8px",
                ...css.neonText("#8b5cf6"),
              }}
            >
              AI ANALYZING...
            </div>
            <div style={{ fontSize: "13px", color: "#475569" }}>
              Checking for authenticity, duplicates, and manipulation
            </div>
            <XPBar pct={75} color="#8b5cf6" height={4} />
          </div>
        )}

        {stage === "result" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            {result === "approved" ? (
              <>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>✅</div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#22c55e",
                    marginBottom: "8px",
                  }}
                >
                  VERIFIED & APPROVED
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#475569",
                    marginBottom: "20px",
                  }}
                >
                  Your mission proof has been authenticated. XP granted!
                </div>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    ...css.neonText("#fbbf24"),
                  }}
                >
                  +100 RE
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>🚨</div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 800,
                    color: "#ef4444",
                    marginBottom: "8px",
                  }}
                >
                  SUSPICIOUS ACTIVITY
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#475569",
                    marginBottom: "20px",
                  }}
                >
                  AI detected potential manipulation. A recovery mission has
                  been assigned.
                </div>
                <div
                  style={{
                    fontSize: "28px",
                    fontWeight: 900,
                    color: "#ef4444",
                  }}
                >
                  -300 RE
                </div>
              </>
            )}
            <button
              onClick={onClose}
              style={{
                marginTop: "20px",
                padding: "10px 24px",
                borderRadius: "8px",
                border: "none",
                background:
                  result === "approved"
                    ? "rgba(34,197,94,0.2)"
                    : "rgba(239,68,68,0.2)",
                color: result === "approved" ? "#22c55e" : "#ef4444",
                cursor: "pointer",
                fontWeight: 700,
                fontFamily: "inherit",
              }}
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function GrindRealm() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState(INIT_USER);
  const [missions, setMissions] = useState(INIT_MISSIONS);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [toasts, setToasts] = useState([]);
  const [showAntiCheat, setShowAntiCheat] = useState(false);
  const toastId = useRef(0);

  const addToast = useCallback((toast) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      4000,
    );
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const completeTask = useCallback(
    (missionId) => {
      const mission = missions.find((m) => m.id === missionId);
      if (!mission || mission.completed) return;

      setMissions((prev) =>
        prev.map((m) => (m.id === missionId ? { ...m, completed: true } : m)),
      );
      setUser((prev) => ({
        ...prev,
        re: prev.re + mission.xp,
        realmXP: {
          ...prev.realmXP,
          [mission.realm]: (prev.realmXP[mission.realm] || 0) + mission.xp * 2,
        },
      }));

      addToast({
        icon: "⚡",
        title: `Mission Complete!`,
        msg: `+${mission.xp} RE earned · ${mission.title}`,
        color: "#fbbf24",
      });

      // Check rank up
      setTimeout(() => {
        setUser((prev) => {
          const oldRank = getRank(prev.re - mission.xp);
          const newRank = getRank(prev.re);
          if (newRank.name !== oldRank.name) {
            addToast({
              icon: newRank.icon,
              title: `RANK UP! ${newRank.name.toUpperCase()}`,
              msg: `You've reached ${newRank.name} rank!`,
              color: newRank.color,
            });
          }
          return prev;
        });
      }, 100);
    },
    [missions, addToast],
  );

  if (!authed) {
    return (
      <div style={css.app}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;800;900&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          ::-webkit-scrollbar { width: 4px; }
          ::-webkit-scrollbar-track { background: #0a0a12; }
          ::-webkit-scrollbar-thumb { background: #3730a3; border-radius: 2px; }
          @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        `}</style>
        <AuthScreen
          onLogin={(u) => {
            setUser((prev) => ({ ...prev, name: u.name, avatar: u.avatar }));
            setAuthed(true);
          }}
        />
      </div>
    );
  }

  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: "⚡" },
    { id: "realms", label: "Realms", icon: "🌐" },
    { id: "mentor", label: "AI Mentor", icon: "🤖" },
    { id: "board", label: "Rankings", icon: "🏆" },
    { id: "analytics", label: "Analytics", icon: "📊" },
  ];

  const completedToday = missions.filter((m) => m.completed).length;

  return (
    <div style={{ ...css.app, fontFamily: "'Space Grotesk', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a12; }
        ::-webkit-scrollbar-thumb { background: #3730a3; border-radius: 2px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
        button:hover { filter: brightness(1.1); }
      `}</style>

      <BgGrid />
      <Toast toasts={toasts} removeToast={removeToast} />
      {showAntiCheat && (
        <AntiCheatModal onClose={() => setShowAntiCheat(false)} />
      )}

      {/* Top Nav */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(5,5,8,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(139,92,246,0.15)",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          height: "60px",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontWeight: 900,
            fontSize: "16px",
            letterSpacing: "0.05em",
            background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginRight: "24px",
            whiteSpace: "nowrap",
          }}
        >
          ⚔️ GRIND REALM
        </div>

        {/* Nav items - desktop */}
        <div
          style={{ display: "flex", gap: "4px", flex: 1, overflowX: "auto" }}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background:
                  activeTab === item.id
                    ? "rgba(139,92,246,0.2)"
                    : "transparent",
                color: activeTab === item.id ? "#c4b5fd" : "#475569",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "13px",
                fontFamily: "inherit",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
                borderBottom:
                  activeTab === item.id
                    ? "2px solid #8b5cf6"
                    : "2px solid transparent",
              }}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {/* Right section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginLeft: "12px",
          }}
        >
          {/* Anti-cheat button */}
          <button
            onClick={() => setShowAntiCheat(true)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.25)",
              color: "#ef4444",
              fontSize: "12px",
              cursor: "pointer",
              fontFamily: "inherit",
              fontWeight: 700,
            }}
          >
            🛡️ Verify
          </button>

          {/* User info */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #8b5cf6, #06b6d4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: 800,
              }}
            >
              {user.avatar || user.name?.[0]?.toUpperCase()}
            </div>
            <div style={{ display: "none" }}>
              <div style={{ fontSize: "12px", fontWeight: 700 }}>
                {user.name}
              </div>
              <div style={{ fontSize: "10px", color: "#475569" }}>
                {getRank(user.re).name}
              </div>
            </div>
          </div>

          {/* RE Counter */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 10px",
              borderRadius: "8px",
              background: "rgba(251,191,36,0.1)",
              border: "1px solid rgba(251,191,36,0.2)",
            }}
          >
            <span style={{ fontSize: "14px" }}>⚡</span>
            <span
              style={{ fontSize: "13px", fontWeight: 800, color: "#fbbf24" }}
            >
              {user.re.toLocaleString()}
            </span>
          </div>
        </div>
      </nav>

      {/* Mission progress bar */}
      <div
        style={{
          height: "3px",
          background: `linear-gradient(90deg, #8b5cf6, #06b6d4)`,
          width: `${(completedToday / missions.length) * 100}%`,
          transition: "width 0.8s ease",
          boxShadow: "0 0 8px #8b5cf6",
        }}
      />

      {/* Main content */}
      <main style={{ position: "relative", zIndex: 1 }}>
        {activeTab === "dashboard" && (
          <DashboardScreen
            user={user}
            missions={missions}
            onCompleteTask={completeTask}
            addToast={addToast}
          />
        )}
        {activeTab === "realms" && <RealmsScreen user={user} />}
        {activeTab === "mentor" && <AIMentorScreen user={user} />}
        {activeTab === "board" && <LeaderboardScreen />}
        {activeTab === "analytics" && <AnalyticsScreen user={user} />}
      </main>

      {/* Mobile bottom nav */}
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(5,5,8,0.95)",
          backdropFilter: "blur(16px)",
          borderTop: "1px solid rgba(139,92,246,0.15)",
          display: "flex",
          padding: "8px 0 12px",
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            style={{
              flex: 1,
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2px",
              color: activeTab === item.id ? "#a78bfa" : "#374151",
              fontSize: "10px",
              fontWeight: 700,
              fontFamily: "inherit",
              transition: "all 0.2s",
            }}
          >
            <span
              style={{
                fontSize: "20px",
                filter: activeTab === item.id ? "none" : "grayscale(0.7)",
              }}
            >
              {item.icon}
            </span>
            <span style={{ letterSpacing: "0.05em" }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
