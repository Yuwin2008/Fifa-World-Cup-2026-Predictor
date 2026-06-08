import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Analytics } from "@vercel/analytics/react";

const DATA = {
    champion: { FR: 13.55, AR: 11.8, ES: 8.5, EN: 7.2, BR: 6.05, PT: 5.25, NL: 5.0, CO: 4.7, EC: 4.45, DE: 4.0, NO: 3.6, SN: 3.2, TR: 3.0, JP: 2.9, UY: 2.65, HR: 2.55, CH: 2.5, MX: 1.25, BE: 1.15, PY: 1.05 },
    finalist: { FR: 20.0, AR: 18.75, ES: 16.0, EN: 12.7, BR: 13.2, PT: 10.45, NL: 10.35, CO: 8.45, EC: 9.8, DE: 8.45, NO: 7.15, SN: 7.3, TR: 5.9, JP: 5.95, UY: 5.45, HR: 6.55, CH: 5.2, MX: 3.6, BE: 3.45, PY: 2.75 },
    semifinal: { FR: 29.1, AR: 27.4, ES: 22.8, EN: 20.1, BR: 21.3, PT: 18.6, NL: 18.2, CO: 15.4, EC: 17.9, DE: 15.8, NO: 13.5, SN: 14.1, TR: 12.3, JP: 11.8, UY: 10.9, HR: 12.5, CH: 11.9, MX: 7.4, BE: 7.9, PY: 6.8 },
    quarterfinal: { FR: 32.35, AR: 30.95, ES: 25.2, EN: 22.5, BR: 22.75, PT: 18.6, NL: 18.9, CO: 16.05, EC: 19.9, DE: 16.95, NO: 15.05, SN: 15.65, TR: 13.9, JP: 12.6, UY: 11.9, HR: 13.25, CH: 13.25, MX: 8.25, BE: 8.55, PY: 7.45 },
    qualify: { FR: 94.45, AR: 96.5, ES: 95.15, EN: 95.85, BR: 95.15, PT: 93.25, NL: 94.85, CO: 92.0, EC: 97.4, DE: 96.05, NO: 83.6, SN: 77.1, TR: 88.1, JP: 90.15, UY: 87.45, HR: 89.0, CH: 95.7, MX: 91.8, BE: 92.5, PY: 76.45 },
    elo: { FR: 2082, AR: 2113, ES: 2165, EN: 2020, BR: 1984, PT: 1984, NL: 1961, CO: 1975, EC: 1933, DE: 1923, NO: 1912, SN: 1879, TR: 1902, JP: 1904, UY: 1892, HR: 1930, CH: 1889, MX: 1858, BE: 1866, PY: 1833 },
};

const NAMES = {
    FR: "France", AR: "Argentina", ES: "Spain", EN: "England", BR: "Brazil",
    PT: "Portugal", NL: "Netherlands", BE: "Belgium", DE: "Germany", CO: "Colombia",
    EC: "Ecuador", UY: "Uruguay", NO: "Norway", HR: "Croatia", JP: "Japan",
    MX: "Mexico", TR: "Turkey", SN: "Senegal", CH: "Switzerland", PY: "Paraguay",
};

const FLAGS = {
    FR: "🇫🇷", AR: "🇦🇷", ES: "🇪🇸", EN: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", BR: "🇧🇷", PT: "🇵🇹", NL: "🇳🇱", BE: "🇧🇪",
    DE: "🇩🇪", CO: "🇨🇴", EC: "🇪🇨", UY: "🇺🇾", NO: "🇳🇴", HR: "🇭🇷", JP: "🇯🇵",
    MX: "🇲🇽", TR: "🇹🇷", SN: "🇸🇳", CH: "🇨🇭", PY: "🇵🇾",
};

const GROUPS = {
    A: ["MX", "ZA", "KR", "CZ"], B: ["CA", "CH", "QA", "BA"], C: ["BR", "MA", "HT", "SQ"],
    D: ["US", "PY", "AU", "TR"], E: ["DE", "CW", "CI", "EC"], F: ["NL", "JP", "TN", "SE"],
    G: ["BE", "EG", "IR", "NZ"], H: ["ES", "CV", "SA", "UY"], I: ["FR", "SN", "NO", "IQ"],
    J: ["AR", "DZ", "AT", "JO"], K: ["PT", "UZ", "CO", "CD"], L: ["EN", "HR", "GH", "PA"],
};

const ALL_GROUPS_TEAMS = Object.values(GROUPS).flat();

const GROUP_NAMES = {
    MX: "Mexico", ZA: "South Africa", KR: "South Korea", CZ: "Czech Republic",
    CA: "Canada", CH: "Switzerland", QA: "Qatar", BA: "Bosnia",
    BR: "Brazil", MA: "Morocco", HT: "Haiti", SQ: "Kosovo",
    US: "USA", PY: "Paraguay", AU: "Australia", TR: "Turkey",
    DE: "Germany", CW: "Curaçao", CI: "Ivory Coast", EC: "Ecuador",
    NL: "Netherlands", JP: "Japan", TN: "Tunisia", SE: "Sweden",
    BE: "Belgium", EG: "Egypt", IR: "Iran", NZ: "New Zealand",
    ES: "Spain", CV: "Cape Verde", SA: "Saudi Arabia", UY: "Uruguay",
    FR: "France", SN: "Senegal", NO: "Norway", IQ: "Iraq",
    AR: "Argentina", DZ: "Algeria", AT: "Austria", JO: "Jordan",
    PT: "Portugal", UZ: "Uzbekistan", CO: "Colombia", CD: "DR Congo",
    EN: "England", HR: "Croatia", GH: "Ghana", PA: "Panama",
};

const GROUP_FLAGS = {
    ...FLAGS, ZA: "🇿🇦", KR: "🇰🇷", CZ: "🇨🇿", CA: "🇨🇦", QA: "🇶🇦", BA: "🇧🇦",
    MA: "🇲🇦", HT: "🇭🇹", SQ: "🇽🇰", US: "🇺🇸", AU: "🇦🇺", CW: "🇨🇼", CI: "🇨🇮",
    TN: "🇹🇳", SE: "🇸🇪", EG: "🇪🇬", IR: "🇮🇷", NZ: "🇳🇿", CV: "🇨🇻", SA: "🇸🇦",
    IQ: "🇮🇶", DZ: "🇩🇿", AT: "🇦🇹", JO: "🇯🇴", UZ: "🇺🇿", CD: "🇨🇩", GH: "🇬🇭", PA: "🇵🇦",
};

const TABS = ["🏆 Predictions", "📊 Probabilities", "⚽ Groups", "🔬 Match Simulator"];

const METRICS = [
    { key: "champion", label: "Win WC", color: "#f59e0b" },
    { key: "finalist", label: "Final", color: "#60a5fa" },
    { key: "semifinal", label: "Semi", color: "#a78bfa" },
    { key: "quarterfinal", label: "Quarter", color: "#34d399" },
    { key: "qualify", label: "Group Stage", color: "#fb7185" },
];

function getEloProbs(e1, e2) {
    // Logistic model approximation
    const diff = e1 - e2;
    const pHome = 1 / (1 + Math.pow(10, -diff / 400)) * 0.7 + 0.15;
    const pAway = 1 / (1 + Math.pow(10, diff / 400)) * 0.7 + 0.15;
    const pDraw = Math.max(0.05, 1 - pHome - pAway + 0.15);
    const total = pHome + pAway + pDraw;
    return { pHome: pHome / total, pDraw: pDraw / total, pAway: pAway / total };
}

export default function App() {
    const [tab, setTab] = useState(0);
    const [metric, setMetric] = useState("champion");
    const [simTeam1, setSimTeam1] = useState("FR");
    const [simTeam2, setSimTeam2] = useState("AR");
    const [hoveredTeam, setHoveredTeam] = useState(null);

    const teamCodes = Object.keys(DATA.champion).sort((a, b) => DATA.champion[b] - DATA.champion[a]);

    const chartData = teamCodes.map(c => ({
        code: c,
        name: NAMES[c] || c,
        flag: FLAGS[c] || "🏳",
        value: DATA[metric][c] || 0,
        elo: DATA.elo[c] || 0,
    }));

    const allTeamCodes = Object.keys(GROUP_NAMES).sort();
    const e1 = DATA.elo[simTeam1] || 1800;
    const e2 = DATA.elo[simTeam2] || 1800;
    const { pHome, pDraw, pAway } = getEloProbs(e1, e2);

    return (
        <div style={{
            minHeight: "100vh", background: "#050a0e",
            fontFamily: "'Georgia', 'Times New Roman', serif",
            color: "#e8d5b0"
        }}>
            {/* Header */}
            <div style={{
                background: "linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%)",
                borderBottom: "1px solid #1e3a5f",
                padding: "2rem 2rem 1.5rem",
                textAlign: "center",
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(30,90,160,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(180,120,0,0.1) 0%, transparent 60%)",
                    pointerEvents: "none"
                }} />
                <div style={{ fontSize: "0.75rem", letterSpacing: "0.3em", color: "#7ea5c5", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                    Machine Learning · Monte Carlo · 10,000 Simulations
                </div>
                <h1 style={{
                    fontSize: "clamp(1.6rem,3vw,2.4rem)", lineHeight: 1.05, fontWeight: "700",
                    background: "linear-gradient(135deg, #f59e0b, #fde68a, #f59e0b)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    margin: "0 0 0.25rem", letterSpacing: "-0.02em"
                }}>
                    FIFA World Cup 2026
                </h1>
                <div style={{ fontSize: "1.1rem", color: "#94afc5", letterSpacing: "0.1em" }}>
                    AI Prediction Model — USA · Canada · Mexico
                    By Yuwin_2407
                </div>
                <div style={{
                    display: "flex", justifyContent: "center", gap: "1.5rem", marginTop: "1rem",
                    fontSize: "0.75rem", color: "#607d93"
                }}>
                    <span>🤖 Random Forest Classifier</span>
                    <span>·</span>
                    <span>📈 ELO Ratings Engine</span>
                    <span>·</span>
                    <span>🎲 Monte Carlo Simulation</span>
                </div>
            </div>

            {/* Tabs */}
            <div style={{
                display: "flex", background: "#080f18", borderBottom: "1px solid #1a2e42",
                overflowX: "auto"
            }}>
                {TABS.map((t, i) => (
                    <button key={i} onClick={() => setTab(i)} style={{
                        flex: "1 0 auto", padding: "0.85rem 1rem",
                        background: tab === i ? "#0d1e30" : "transparent",
                        color: tab === i ? "#f59e0b" : "#6b8fa8",
                        border: "none", borderBottom: tab === i ? "2px solid #f59e0b" : "2px solid transparent",
                        cursor: "pointer", fontSize: "0.85rem", fontFamily: "inherit",
                        letterSpacing: "0.05em", transition: "all 0.2s", whiteSpace: "nowrap"
                    }}>{t}</button>
                ))}
            </div>

            <div style={{ padding: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>

                {/* TAB 0: Predictions podium */}
                {tab === 0 && (
                    <div>
                        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                            <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#4a6a7e", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                                Most Likely Champion
                            </div>
                            <div style={{
                                display: "inline-flex", alignItems: "center", gap: "1rem",
                                background: "linear-gradient(135deg, #1a2e42, #0f1e2e)",
                                border: "1px solid #c8880033",
                                borderRadius: "1rem", padding: "1.5rem 2.5rem",
                            }}>
                                <div style={{ fontSize: "3rem" }}>{FLAGS[teamCodes[0]] || "🏳"}</div>
                                <div>
                                    <div style={{ fontSize: "2rem", fontWeight: "700", color: "#fde68a" }}>{NAMES[teamCodes[0]] || teamCodes[0]}</div>
                                    <div style={{ fontSize: "1.1rem", color: "#f59e0b" }}>
                                        {DATA.champion[teamCodes[0]]}% championship probability
                                    </div>
                                    <div style={{ fontSize: "0.75rem", color: "#607d93", marginTop: "0.2rem" }}>
                                        ELO Rating: {DATA.elo[teamCodes[0]]} · Top seed in Group {Object.entries(GROUPS).find(([g, ts]) => ts.includes(teamCodes[0]))?.[0]}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Podium top 3 */}
                        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", alignItems: "flex-end", marginBottom: "2rem" }}>
                            {[1, 0, 2].map((rank, i) => {
                                const c = teamCodes[rank];
                                const heights = [100, 130, 85];
                                const colors = ["#60a5fa", "#f59e0b", "#cd7c43"];
                                const labels = ["2nd", "1st", "3rd"];
                                return (
                                    <div key={c} style={{ textAlign: "center" }}>
                                        <div style={{ marginBottom: "0.5rem" }}>
                                            <div style={{ fontSize: "1.8rem" }}>{FLAGS[c] || "🏳"}</div>
                                            <div style={{ fontSize: "0.85rem", color: "#c8d8e4" }}>{NAMES[c] || c}</div>
                                            <div style={{ fontSize: "1rem", fontWeight: "700", color: colors[i] }}>{DATA.champion[c]}%</div>
                                        </div>
                                        <div style={{
                                            width: "90px", height: `${heights[i]}px`,
                                            background: `linear-gradient(180deg, ${colors[i]}33, ${colors[i]}11)`,
                                            border: `1px solid ${colors[i]}44`,
                                            borderRadius: "0.4rem 0.4rem 0 0",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: "1rem", color: colors[i], fontWeight: "700"
                                        }}>{labels[i]}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Top 10 list */}
                        <div style={{ background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "0.75rem", overflow: "hidden" }}>
                            <div style={{ padding: "0.75rem 1rem", background: "#0d2137", fontSize: "0.7rem", letterSpacing: "0.15em", color: "#4a6a7e", textTransform: "uppercase" }}>
                                Top 20 Contenders
                            </div>
                            {teamCodes.map((c, idx) => {
                                const champ = DATA.champion[c] || 0;
                                const maxChamp = DATA.champion[teamCodes[0]];
                                return (
                                    <div key={c} style={{
                                        display: "flex", alignItems: "center", gap: "0.75rem",
                                        padding: "0.6rem 1rem",
                                        borderBottom: idx < teamCodes.length - 1 ? "1px solid #0f1e2e" : "none",
                                        background: hoveredTeam === c ? "#0d2137" : "transparent",
                                        transition: "background 0.15s", cursor: "default"
                                    }}
                                        onMouseEnter={() => setHoveredTeam(c)}
                                        onMouseLeave={() => setHoveredTeam(null)}
                                    >
                                        <div style={{ width: "1.5rem", textAlign: "right", fontSize: "0.75rem", color: "#3a5a72" }}>{idx + 1}</div>
                                        <div style={{ fontSize: "1.3rem", lineHeight: 1 }}>{FLAGS[c] || "🏳"}</div>
                                        <div style={{ flex: "1", fontSize: "0.9rem", color: "#c8d8e4" }}>{NAMES[c] || c}</div>
                                        <div style={{ width: "120px" }}>
                                            <div style={{ height: "6px", background: "#0f1e2e", borderRadius: "3px", overflow: "hidden" }}>
                                                <div style={{
                                                    height: "100%", width: `${(champ / maxChamp) * 100}%`,
                                                    background: "linear-gradient(90deg,#b45309,#f59e0b)",
                                                    borderRadius: "3px", transition: "width 0.4s"
                                                }} />
                                            </div>
                                        </div>
                                        <div style={{ width: "50px", textAlign: "right", fontWeight: "700", color: "#f59e0b", fontSize: "0.9rem" }}>{champ}%</div>
                                        <div style={{ width: "60px", textAlign: "right", fontSize: "0.75rem", color: "#4a6a7e" }}>ELO {DATA.elo[c] || "—"}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* TAB 1: Probabilities chart */}
                {tab === 1 && (
                    <div>
                        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                            {METRICS.map(m => (
                                <button key={m.key} onClick={() => setMetric(m.key)} style={{
                                    padding: "0.4rem 0.9rem", borderRadius: "2rem", border: "1px solid",
                                    borderColor: metric === m.key ? m.color : "#1a2e42",
                                    background: metric === m.key ? `${m.color}22` : "transparent",
                                    color: metric === m.key ? m.color : "#6b8fa8",
                                    cursor: "pointer", fontSize: "0.8rem", fontFamily: "inherit",
                                    transition: "all 0.2s"
                                }}>{m.label}</button>
                            ))}
                        </div>
                        <div style={{ background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "0.75rem", padding: "1rem" }}>
                            <ResponsiveContainer width="100%" height={360}>
                                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 60 }}>
                                    <XAxis dataKey="flag" tick={{ fill: "#6b8fa8", fontSize: 14 }} tickLine={false} axisLine={false}
                                        interval={0} />
                                    <YAxis tick={{ fill: "#4a6a7e", fontSize: 11 }} tickLine={false} axisLine={false}
                                        tickFormatter={v => `${v}%`} />
                                    <Tooltip
                                        contentStyle={{ background: "#0d1e30", border: "1px solid #1a3550", borderRadius: "0.5rem", color: "#e8d5b0" }}
                                        formatter={(v, n, p) => [`${v}%`, METRICS.find(m => m.key === metric)?.label]}
                                        labelFormatter={(l, p) => p?.[0]?.payload?.name || l}
                                    />
                                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                        {chartData.map((entry, i) => (
                                            <Cell key={i}
                                                fill={i === 0 ? "#f59e0b" : i === 1 ? "#60a5fa" : i === 2 ? "#a78bfa" : METRICS.find(m => m.key === metric)?.color || "#34d399"}
                                                fillOpacity={0.85}
                                            />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Stats table */}
                        <div style={{ marginTop: "1.5rem", background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "0.75rem", overflow: "hidden" }}>
                            <div style={{ overflowX: "auto" }}>
                                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" }}>
                                    <thead>
                                        <tr style={{ background: "#0d2137" }}>
                                            <th style={{ padding: "0.6rem 1rem", textAlign: "left", color: "#4a6a7e", fontWeight: "400", letterSpacing: "0.1em", fontSize: "0.7rem" }}>TEAM</th>
                                            {METRICS.map(m => (
                                                <th key={m.key} style={{ padding: "0.6rem 0.75rem", textAlign: "right", color: m.color, fontWeight: "400", letterSpacing: "0.05em", fontSize: "0.7rem" }}>{m.label.toUpperCase()}</th>
                                            ))}
                                            <th style={{ padding: "0.6rem 0.75rem", textAlign: "right", color: "#4a6a7e", fontWeight: "400", letterSpacing: "0.05em", fontSize: "0.7rem" }}>ELO</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {teamCodes.map((c, i) => (
                                            <tr key={c} style={{ borderTop: "1px solid #0f1e2e", background: i % 2 === 0 ? "transparent" : "#080f16" }}>
                                                <td style={{ padding: "0.5rem 1rem" }}>
                                                    <span style={{ marginRight: "0.4rem" }}>{FLAGS[c] || "🏳"}</span>
                                                    <span style={{ color: "#c8d8e4" }}>{NAMES[c] || c}</span>
                                                </td>
                                                {METRICS.map(m => (
                                                    <td key={m.key} style={{ padding: "0.5rem 0.75rem", textAlign: "right", color: m.key === metric ? m.color : "#6b8fa8", fontWeight: m.key === metric ? "700" : "400" }}>
                                                        {DATA[m.key][c] || 0}%
                                                    </td>
                                                ))}
                                                <td style={{ padding: "0.5rem 0.75rem", textAlign: "right", color: "#4a6a7e" }}>{DATA.elo[c] || "—"}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {/* TAB 2: Groups */}
                {tab === 2 && (
                    <div>
                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
                            gap: "1rem"
                        }}>
                            {Object.entries(GROUPS).map(([grp, teams]) => (
                                <div key={grp} style={{
                                    background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "0.75rem", overflow: "hidden"
                                }}>
                                    <div style={{
                                        padding: "0.5rem 0.75rem",
                                        background: "linear-gradient(90deg,#0d2137,#091828)",
                                        display: "flex", alignItems: "center", justifyContent: "space-between"
                                    }}>
                                        <span style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#4a6a7e", textTransform: "uppercase" }}>Group</span>
                                        <span style={{ fontSize: "1.5rem", fontWeight: "700", color: "#f59e0b" }}>{grp}</span>
                                    </div>
                                    {teams.map((t, i) => {
                                        const champP = DATA.champion[t] || 0;
                                        const qualP = DATA.qualify[t] || 0;
                                        return (
                                            <div key={t} style={{
                                                padding: "0.5rem 0.75rem",
                                                borderTop: "1px solid #0f1e2e",
                                                display: "flex", alignItems: "center", gap: "0.5rem"
                                            }}>
                                                <span style={{ fontSize: "1.1rem" }}>{GROUP_FLAGS[t] || "🏳"}</span>
                                                <div style={{ flex: 1, minWidth: 0 }}>
                                                    <div style={{ fontSize: "0.8rem", color: "#c8d8e4", truncate: true, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                                                        {GROUP_NAMES[t] || t}
                                                    </div>
                                                    <div style={{ display: "flex", gap: "0.3rem", alignItems: "center", marginTop: "0.15rem" }}>
                                                        <div style={{ flex: 1, height: "3px", background: "#0f1e2e", borderRadius: "2px", overflow: "hidden" }}>
                                                            <div style={{ height: "100%", width: `${qualP}%`, background: "#34d399", borderRadius: "2px" }} />
                                                        </div>
                                                        <span style={{ fontSize: "0.65rem", color: "#4a6a7e" }}>{qualP}%</span>
                                                    </div>
                                                </div>
                                                {champP > 0 && (
                                                    <div style={{
                                                        padding: "0.1rem 0.35rem", borderRadius: "3px",
                                                        background: "#f59e0b22", border: "1px solid #f59e0b44",
                                                        fontSize: "0.65rem", color: "#f59e0b", whiteSpace: "nowrap"
                                                    }}>{champP}%</div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                        <div style={{ marginTop: "1rem", fontSize: "0.7rem", color: "#3a5a72", textAlign: "center" }}>
                            Bar = group stage qualification probability · Badge = championship probability
                        </div>
                    </div>
                )}

                {/* TAB 3: Match Simulator */}
                {tab === 3 && (
                    <div>
                        <div style={{
                            background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "1rem", padding: "2rem", maxWidth: "500px", margin: "0 auto"
                        }}>
                            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
                                <div style={{ fontSize: "0.7rem", letterSpacing: "0.2em", color: "#4a6a7e", textTransform: "uppercase" }}>
                                    Head-to-Head Predictor
                                </div>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                                <div style={{ flex: 1, textAlign: "center" }}>
                                    <div style={{ fontSize: "2.5rem", marginBottom: "0.25rem" }}>{GROUP_FLAGS[simTeam1] || "🏳"}</div>
                                    <select value={simTeam1} onChange={e => setSimTeam1(e.target.value)} style={{
                                        background: "#0d1e30", border: "1px solid #1a3550", color: "#e8d5b0",
                                        padding: "0.4rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.8rem",
                                        fontFamily: "inherit", width: "100%"
                                    }}>
                                        {allTeamCodes.map(c => (
                                            <option key={c} value={c}>{GROUP_NAMES[c] || c}</option>
                                        ))}
                                    </select>
                                    <div style={{ fontSize: "0.7rem", color: "#4a6a7e", marginTop: "0.3rem" }}>ELO {DATA.elo[simTeam1] || 1500}</div>
                                </div>

                                <div style={{ textAlign: "center", color: "#f59e0b", fontWeight: "700", fontSize: "1.2rem" }}>VS</div>

                                <div style={{ flex: 1, textAlign: "center" }}>
                                    <div style={{ fontSize: "2.5rem", marginBottom: "0.25rem" }}>{GROUP_FLAGS[simTeam2] || "🏳"}</div>
                                    <select value={simTeam2} onChange={e => setSimTeam2(e.target.value)} style={{
                                        background: "#0d1e30", border: "1px solid #1a3550", color: "#e8d5b0",
                                        padding: "0.4rem 0.6rem", borderRadius: "0.4rem", fontSize: "0.8rem",
                                        fontFamily: "inherit", width: "100%"
                                    }}>
                                        {allTeamCodes.map(c => (
                                            <option key={c} value={c}>{GROUP_NAMES[c] || c}</option>
                                        ))}
                                    </select>
                                    <div style={{ fontSize: "0.7rem", color: "#4a6a7e", marginTop: "0.3rem" }}>ELO {DATA.elo[simTeam2] || 1500}</div>
                                </div>
                            </div>

                            {/* Result bars */}
                            {[
                                { label: GROUP_NAMES[simTeam1] || simTeam1, prob: pHome, color: "#60a5fa" },
                                { label: "Draw", prob: pDraw, color: "#6b8fa8" },
                                { label: GROUP_NAMES[simTeam2] || simTeam2, prob: pAway, color: "#fb7185" },
                            ].map(({ label, prob, color }) => (
                                <div key={label} style={{ marginBottom: "0.75rem" }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                                        <span style={{ fontSize: "0.8rem", color: "#94afc5" }}>{label}</span>
                                        <span style={{ fontSize: "0.9rem", fontWeight: "700", color }}>{(prob * 100).toFixed(1)}%</span>
                                    </div>
                                    <div style={{ height: "8px", background: "#0f1e2e", borderRadius: "4px", overflow: "hidden" }}>
                                        <div style={{
                                            height: "100%", width: `${prob * 100}%`,
                                            background: `linear-gradient(90deg,${color}88,${color})`,
                                            borderRadius: "4px", transition: "width 0.4s"
                                        }} />
                                    </div>
                                </div>
                            ))}

                            <div style={{
                                marginTop: "1.5rem", padding: "0.75rem",
                                background: "#060d14", borderRadius: "0.5rem",
                                textAlign: "center", fontSize: "0.75rem", color: "#4a6a7e"
                            }}>
                                Based on ELO ratings difference of {Math.abs(e1 - e2)} points
                                {e1 !== e2 && <> · {e1 > e2 ? GROUP_NAMES[simTeam1] || simTeam1 : GROUP_NAMES[simTeam2] || simTeam2} favoured</>}
                            </div>
                        </div>

                        <div style={{ marginTop: "2rem", background: "#0a1825", border: "1px solid #1a2e42", borderRadius: "0.75rem", padding: "1.25rem" }}>
                            <div style={{ fontSize: "0.7rem", letterSpacing: "0.15em", color: "#4a6a7e", textTransform: "uppercase", marginBottom: "1rem" }}>
                                Model Architecture
                            </div>
                            {[
                                ["Algorithm", "Random Forest Classifier (300 trees)"],
                                ["Training Data", "26,294 international matches"],
                                ["Features", "ELO home, ELO away, ELO diff, neutral venue, match type"],
                                ["Outcomes", "Home win / Draw / Away win"],
                                ["Validation Accuracy", "59.1% (vs ~45% baseline)"],
                                ["Simulation", "10,000 Monte Carlo runs of full tournament"],
                                ["ELO System", "Ratings from 1990–2026 (244 nations)"],
                            ].map(([k, v]) => (
                                <div key={k} style={{ display: "flex", gap: "1rem", padding: "0.35rem 0", borderTop: "1px solid #0f1e2e" }}>
                                    <div style={{ width: "140px", fontSize: "0.75rem", color: "#4a6a7e", flexShrink: 0 }}>{k}</div>
                                    <div style={{ fontSize: "0.8rem", color: "#94afc5" }}>{v}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <div style={{ textAlign: "center", padding: "1.5rem", fontSize: "0.7rem", color: "#2a4a5e", borderTop: "1px solid #0f1e2e", marginTop: "1rem" }}>
                Predictions based on statistical modelling and machine learning.
                Model By Yuwin_2407
            </div>
            <Analytics />
        </div>
    );
}
