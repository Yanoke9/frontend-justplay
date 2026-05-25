import { useEffect, useState } from "react";

// ===== ENDPOINTS =====
const EVENTS_URL = "https://backend-justplay.vercel.app/event";
const CATEGORIES_URL = "https://backend-justplay.vercel.app/kategori";
const PEMBICARA_URL = "https://backend-justplay.vercel.app/pembicara";

// ===== TYPES =====
type Stat = {
  title: string;
  value: number;
  icon: string;
};

type EventItem = {
  id: number;
  name: string;
  dateEvent: string;
  category?: { nama: string };
};

type SpeakerItem = {
  id: number;
  name: string;
  role: string;
};

// ===== COMPONENTS =====
/* MENGGUNAKAN STYLE KODE 1: p-5, text-3xl, bg-[#262626], border-gray-100 */
function StatCard({ stat }: { stat: Stat }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {stat.title}
        </span>
        <span className="text-xl">{stat.icon}</span>
      </div>
      <p className="text-3xl font-bold text-[#1a0a10] tracking-tight">{stat.value}</p>
      <div className="h-1 w-8 bg-[#262626] rounded-full" />
    </div>
  );
}

/* MENGGUNAKAN STYLE KODE 1: bg-[#262626], text-[#262626] */
function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span className="w-3 h-0.5 bg-[#262626] rounded-full inline-block" />
      <h2 className="text-sm font-bold text-[#262626] tracking-tight">{title}</h2>
    </div>
  );
}

/* MENGGUNAKAN STYLE KODE 1: py-3, border-gray-50, bg-rose-50 */
function EventListItem({ item, isLast }: { item: EventItem; isLast: boolean }) {
  return (
    <li className={`flex items-center justify-between py-3 ${isLast ? "" : "border-b border-gray-50"}`}>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-[#1a0a10]">{item.name}</span>
        <span className="text-xs text-gray-400">
          {new Date(item.dateEvent).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>
      <span className="text-xs font-medium bg-rose-50 text-[#262626] px-2.5 py-1 rounded-full">
        {item.category?.nama || "Umum"}
      </span>
    </li>
  );
}

/* MENGGUNAKAN STYLE KODE 1: w-9 h-9, gap-3, py-3 */
function SpeakerListItem({ item, index, isLast }: { item: SpeakerItem; index: number; isLast: boolean }) {
  const initials = item.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const colors = [
    "from-[#7B1D3F] to-[#c9395e]",
    "from-[#1a4f7B] to-[#3982c9]",
    "from-[#1a7B3F] to-[#39c970]",
  ];

  return (
    <li className={`flex items-center gap-3 py-3 ${isLast ? "" : "border-b border-gray-50"}`}>
      <div className={`w-9 h-9 rounded-full ${colors[index % colors.length]} text-white text-xs font-bold flex items-center justify-center`}>
        {initials}
      </div>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-[#1a0a10]">{item.name}</span>
        <span className="text-xs text-gray-400">{item.role}</span>
      </div>
    </li>
  );
}

// ===== MAIN DASHBOARD =====
export default function Dashboard() {
  const [stats, setStats] = useState<Stat[]>([
    { title: "Kategori", value: 0, icon: "🐉" },
    { title: "Event", value: 0, icon: "🦌" },
    { title: "Pembicara", value: 0, icon: "🐦‍🔥" },
    { title: "Total Data Modul", value: 0, icon: "🐳" },
  ]);

  const [latestEvents, setLatestEvents] = useState<EventItem[]>([]);
  const [latestSpeakers, setLatestSpeakers] = useState<SpeakerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        const [resEvents, resCategories, resSpeakers] = await Promise.all([
          fetch(EVENTS_URL),
          fetch(CATEGORIES_URL),
          fetch(PEMBICARA_URL),
        ]);

        const eventsData: EventItem[] = await resEvents.json();
        const categoriesData = await resCategories.json();
        const speakersData: SpeakerItem[] = await resSpeakers.json();

        setStats([
          { title: "Kategori", value: categoriesData.length, icon: "🐉" },
          { title: "Event", value: eventsData.length, icon: "🦌" },
          { title: "Pembicara", value: speakersData.length, icon: "🐦‍🔥" },
          { title: "Total Data Modul", value: categoriesData.length + eventsData.length + speakersData.length, icon: "🐳" },
        ]);

        setLatestEvents(eventsData.slice(0, 3));
        setLatestSpeakers(speakersData.slice(0, 3));

      } catch (error) {
        console.error("Gagal memuat statistik dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="text-center mt-20 text-gray-400 text-sm">Memuat ringkasan dashboard...</div>;
  }

  return (
    /* MENGGUNAKAN LAYOUT KODE 1: w-full p-8 space-y-8 */
    <div className="w-full p-8 space-y-8">

      {/* PAGE TITLE (Gaya Kode 1) */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-4 h-0.5 bg-[#ECE5DB] rounded-full inline-block" />
          <span className="text-[10px] font-semibold text-[#ECE5DB] tracking-widest uppercase">
            Overview
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[#ffffff] tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Ringkasan data Invofest hari ini</p>
      </div>

      {/* STATS (Gaya Kode 1) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* CONTENT (Gaya Kode 1) */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Event Terbaru */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <SectionHeader title="Event Terbaru" />
          {latestEvents.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-4">Belum ada data event</p>
          ) : (
            <ul>
              {latestEvents.map((item, i) => (
                <EventListItem
                  key={item.id}
                  item={item}
                  isLast={i === latestEvents.length - 1}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Pembicara Terbaru */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <SectionHeader title="Pembicara Terbaru" />
          {latestSpeakers.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-4">Belum ada data pembicara</p>
          ) : (
            <ul>
              {latestSpeakers.map((item, i) => (
                <SpeakerListItem
                  key={item.id}
                  item={item}
                  index={i}
                  isLast={i === latestSpeakers.length - 1}
                />
              ))}
            </ul>
          )}
        </div>

      </div>
    </div>
  );
}