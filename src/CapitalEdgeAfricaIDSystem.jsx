import { useState, useRef } from "react";
import { ShieldCheck, Cpu, User, QrCode, ScanBarcode, CheckCircle2, Upload, ImagePlus, PenLine } from "lucide-react";

const defaultCardData = {
  DCO: {
    color: "#9D2225",
    name: "Caroline Kusa",
    idNumber: "CEA-DCO8479",
    gender: "F",
    role: "Doping Control Officer",
    acronym: "DCO",
    qualification: "",
    access: "",
    issue: "15-JUN-2026",
    expiry: "14-JUN-2028",
    photo: null,
    signature: null,
  },
  BCO: {
    color: "#9D2225",
    name: "Daniel Kiptoo",
    idNumber: "CEA-BCO4011",
    gender: "M",
    role: "Blood Collection Officer",
    acronym: "BCO",
    qualification: "Certified Phlebotomist (CPT)",
    access: "",
    issue: "10-JUN-2024",
    expiry: "09-JUN-2026",
    photo: null,
    signature: null,
  },
  CHAP: {
    color: "#9D2225",
    name: "Brian Githinji",
    idNumber: "CEA-CHA7321",
    gender: "M",
    role: "Chaperone",
    acronym: "CHAP",
    qualification: "",
    access: "",
    issue: "18-JUN-2024",
    expiry: "17-JUN-2026",
    photo: null,
    signature: null,
  },
};

export default function AntiDopingCards() {
  const [activeTab, setActiveTab] = useState("DCO");
  const [cardData, setCardData] = useState(defaultCardData);

  const photoInputRef = useRef(null);
  const sigInputRef = useRef(null);

  const activeData = cardData[activeTab];

  const handleInputChange = (field, value) => {
    setCardData((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], [field]: value },
    }));
  };

  const handleFileUpload = (field, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => handleInputChange(field, ev.target.result);
    reader.readAsDataURL(file);
  };

  const tabs = [
    { key: "DCO", label: "Edit DCO Card" },
    { key: "BCO", label: "Edit BCO Card" },
    { key: "CHAP", label: "Edit Chaperone Card" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 flex flex-col items-center font-sans">
      <div className="max-w-7xl w-full">

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">Capital Edge Africa-ID System</h1>
          <p className="text-slate-500 mt-2">Edit the fields below to customize your credentials</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 gap-4 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-6 py-2 rounded-full font-semibold transition-all text-sm ${
                activeTab === t.key
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-slate-500 hover:bg-slate-200 shadow"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">

          {/* ── Editor Panel ── */}
          <div className="w-full lg:w-96 bg-white p-6 rounded-xl shadow-lg border border-slate-200 shrink-0 text-left">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Edit Details</h3>

            <div className="space-y-4">

              {/* Color */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Theme Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={activeData.color}
                    onChange={(e) => handleInputChange("color", e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer border-0 p-0"
                  />
                  <span className="text-sm font-mono text-slate-600">{activeData.color}</span>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">ID Photo</label>
                <div
                  onClick={() => photoInputRef.current.click()}
                  className="w-full border-2 border-dashed border-slate-300 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group"
                >
                  {activeData.photo ? (
                    <img
                      src={activeData.photo}
                      alt="ID"
                      className="w-14 h-16 object-cover rounded border border-slate-200"
                    />
                  ) : (
                    <div className="w-14 h-16 bg-slate-100 rounded flex items-center justify-center border border-slate-200 shrink-0">
                      <ImagePlus size={22} className="text-slate-400 group-hover:text-blue-400" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-600 group-hover:text-blue-600">
                      {activeData.photo ? "Change Photo" : "Upload Photo"}
                    </p>
                    <p className="text-xs text-slate-400">JPG, PNG — passport style</p>
                  </div>
                  <Upload size={16} className="ml-auto text-slate-400 group-hover:text-blue-400" />
                </div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload("photo", e)}
                />
              </div>

              {/* Signature Upload */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Signature</label>
                <div
                  onClick={() => sigInputRef.current.click()}
                  className="w-full border-2 border-dashed border-slate-300 rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group"
                >
                  {activeData.signature ? (
                    <img
                      src={activeData.signature}
                      alt="Signature"
                      className="h-10 max-w-[140px] object-contain rounded"
                    />
                  ) : (
                    <div className="w-14 h-10 bg-slate-100 rounded flex items-center justify-center border border-slate-200 shrink-0">
                      <PenLine size={18} className="text-slate-400 group-hover:text-blue-400" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-600 group-hover:text-blue-600">
                      {activeData.signature ? "Change Signature" : "Upload Signature"}
                    </p>
                    <p className="text-xs text-slate-400">PNG with transparent bg preferred</p>
                  </div>
                  <Upload size={16} className="ml-auto text-slate-400 group-hover:text-blue-400" />
                </div>
                <input
                  ref={sigInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload("signature", e)}
                />
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  value={activeData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* ID Number */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">ID Number</label>
                <input
                  type="text"
                  value={activeData.idNumber}
                  onChange={(e) => handleInputChange("idNumber", e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Qualification */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Qualification (Optional)</label>
                <input
                  type="text"
                  value={activeData.qualification || ""}
                  onChange={(e) => handleInputChange("qualification", e.target.value)}
                  placeholder="e.g. Certified Phlebotomist"
                  className="w-full p-2 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Issue & Expiry */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Issued</label>
                  <input
                    type="text"
                    value={activeData.issue}
                    onChange={(e) => handleInputChange("issue", e.target.value)}
                    placeholder="DD-MON-YYYY"
                    className="w-full p-2 border border-slate-300 rounded text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Expiry</label>
                  <input
                    type="text"
                    value={activeData.expiry}
                    onChange={(e) => handleInputChange("expiry", e.target.value)}
                    placeholder="DD-MON-YYYY"
                    className="w-full p-2 border border-slate-300 rounded text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Gender & Access */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Gender</label>
                  <select
                    value={activeData.gender}
                    onChange={(e) => handleInputChange("gender", e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded text-sm outline-none"
                  >
                    <option value="M">M</option>
                    <option value="F">F</option>
                    <option value="X">X</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Access Level</label>
                  <input
                    type="text"
                    value={activeData.access}
                    onChange={(e) => handleInputChange("access", e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded text-sm outline-none"
                  />
                </div>
              </div>

            </div>

            <p className="text-xs text-slate-400 mt-6 italic text-center">Changes apply instantly to the preview.</p>
          </div>

          {/* ── Cards Preview ── */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
            <CardFront data={activeData} />
            <CardBack data={activeData} />
          </div>

        </div>
      </div>
    </div>
  );
}

/* ── CARD FRONT ── */
function CardFront({ data }) {
  return (
    <div className="w-[320px] h-[520px] bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-200 shrink-0 text-left select-none">

      {/* Lanyard Hole */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-3 bg-slate-300 rounded-full shadow-inner z-20" />

      {/* ── Header ── */}
      <div
        style={{ backgroundColor: data.color }}
        className="text-white pt-8 pb-4 px-4 relative overflow-hidden flex items-center gap-3 shrink-0 transition-colors duration-300"
      >
        {/* Faint shield watermark */}
        <div className="absolute -right-3 -top-3 opacity-15">
          <ShieldCheck size={88} />
        </div>

        {/* Logo circle */}
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 z-10 shadow-md">
          <span
            className="font-black text-base leading-none"
            style={{ color: data.color }}
          >
            CE
          </span>
        </div>

        <div className="z-10">
          <h1 className="text-lg font-black tracking-tight leading-tight uppercase">
            CAPITAL EDGE AFRICA
          </h1>
        </div>
      </div>

      {/* ── Chip / Hologram + Photo Row ── */}
      <div className="flex justify-between items-start px-5 mt-5 shrink-0">
        {/* Left: chip + hologram */}
        <div className="flex flex-col gap-3">
          <div className="w-10 h-8 rounded bg-gradient-to-br from-yellow-200 to-yellow-500 border border-yellow-600 flex items-center justify-center shadow-sm">
            <Cpu size={18} className="text-yellow-800 opacity-75" />
          </div>
          <div
            className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center shadow-inner overflow-hidden relative bg-slate-100"
          >
            <div
              className="absolute inset-0 opacity-25"
              style={{ background: `conic-gradient(from 0deg, transparent, ${data.color}, transparent, ${data.color}, transparent)` }}
            />
            <ShieldCheck size={18} className="text-slate-400 z-10" />
          </div>
        </div>

        {/* Right: photo */}
        <div className="w-32 h-40 bg-slate-200 rounded-md border-2 border-slate-300 flex flex-col items-center justify-center overflow-hidden shadow-md relative shrink-0">
          {data.photo ? (
            <img src={data.photo} alt="ID" className="w-full h-full object-cover" />
          ) : (
            <>
              <User size={60} className="text-slate-400 mt-3" />
              <div className="absolute bottom-0 w-full bg-slate-800 text-white text-[8px] text-center py-1 opacity-80 tracking-wide">
                OFFICIAL ID PHOTO
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Personal Details ── */}
      <div className="px-5 mt-4 flex-grow">

        {/* Name */}
        <div className="mb-3">
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mb-0.5">Legal Name</p>
          <p
            className="text-2xl font-black uppercase leading-none tracking-tight"
            style={{ color: data.color }}
          >
            {data.name || "\u00A0"}
          </p>
        </div>

        {/* Designation */}
        <div
          className="bg-slate-50 border-l-4 px-3 py-2 transition-colors duration-300"
          style={{ borderLeftColor: data.color }}
        >
          <p className="text-[9px] text-slate-500 uppercase tracking-wider font-bold mb-0.5">Designation</p>
          <p className="text-sm font-bold text-slate-800 leading-snug">
            {data.role} ({data.acronym})
          </p>
          {data.qualification && (
            <p className="text-xs font-semibold text-slate-600 mt-1 flex items-center gap-1">
              <CheckCircle2 size={11} style={{ color: data.color }} />
              {data.qualification}
            </p>
          )}
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-4">
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">CEA ID</p>
            <p className="text-sm font-bold text-slate-800">{data.idNumber}</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Sex / Sexe</p>
            <p className="text-sm font-bold text-slate-800">{data.gender}</p>
          </div>
          <div>
            <p className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Issued</p>
            <p className="text-xs font-semibold text-slate-700">{data.issue}</p>
          </div>
          <div>
            <p className="text-[9px] text-red-600 uppercase font-bold tracking-wider">Expiry</p>
            <p className="text-xs font-bold text-red-600">{data.expiry}</p>
          </div>
        </div>
      </div>

      {/* ── Footer ── */}
      <div
        style={{ backgroundColor: data.color }}
        className="text-white py-2 px-4 text-center mt-auto border-t-4 border-slate-900 transition-colors duration-300 min-h-[32px] flex items-center justify-center shrink-0"
      >
        <p className="text-[11px] font-black tracking-widest">{data.access || "\u00A0"}</p>
      </div>
    </div>
  );
}

/* ── CARD BACK ── */
function CardBack({ data }) {
  return (
    <div className="w-[320px] h-[520px] bg-slate-50 rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-200 shrink-0 text-left select-none">

      {/* Lanyard Hole */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-3 bg-slate-300 rounded-full shadow-inner z-20" />

      {/* Magnetic Stripe */}
      <div className="w-full h-10 bg-slate-800 mt-6 shrink-0" />

      <div className="px-5 py-3 flex-grow flex flex-col justify-between overflow-hidden">

        {/* English Mandate */}
        <div>
          <h3 className="text-[9px] font-black text-slate-800 uppercase border-b border-slate-300 pb-1 mb-1 tracking-wider">
            Official Mandate
          </h3>
          <p className="text-[7.5px] text-slate-700 leading-tight text-justify">
            The individual pictured on the front of this card is an authorized representative acting on behalf of{" "}
            <strong>Capital Edge Africa</strong>. They are officially appointed to conduct and manage Sample Collection
            Sessions in strict compliance with the <strong>World Anti-Doping Code</strong> and the{" "}
            <strong>International Standard for Testing and Investigations (ISTI)</strong>.
          </p>
        </div>

        {/* Multilingual Mandate */}
        <div>
          <h3 className="text-[9px] font-black text-slate-800 uppercase border-b border-slate-300 pb-1 mb-1 tracking-wider">
            Mamlaka Rasmi
          </h3>
          <p className="text-[7px] text-slate-700 leading-tight text-justify">
            Mtu anayeonekana kwenye picha iliyo mbele ya kadi hii ni mwakilishi aliyeidhinishwa na anafanya kazi kwa niaba ya 
            <strong> Capital Edge Africa</strong>. Ameteuliwa rasmi kuendesha na kusimamia Shughuli za Ukusanyaji wa Sampuli kwa kuzingatia 
            kikamilifu <strong>Kanuni za Dunia za Kupinga Matumizi ya Dawa za Kusisimua Misuli</strong> (World Anti-Doping Code) na <strong>Viwango vya Kimataifa vya 
            Upimaji na Uchunguzi</strong> (ISTI).
          </p>
        
        </div>

        {/* Signature */}
        <div className="border-t border-slate-300 pt-2">
          <p className="text-[8px] text-slate-500 uppercase mb-1 font-semibold">Authorized By / Autorisé par :</p>
          <div className="h-10 flex items-end mb-1">
            {data.signature ? (
              <img
                src={data.signature}
                alt="Signature"
                className="h-9 max-w-[160px] object-contain"
              />
            ) : (
              <div className="w-36 border-b border-dashed border-slate-400 pb-1">
                <span className="text-[10px] italic text-slate-400 font-serif leading-none">
                  [Signature Placeholder]
                </span>
              </div>
            )}
          </div>
          <p className="text-[7px] text-slate-500 font-bold uppercase tracking-wider">
            Director, Capital Edge Africa
          </p>
        </div>

        {/* Scannables & Contact */}
        <div className="flex items-end justify-between mt-1">
          <div className="flex gap-2 items-end">
            <div className="w-11 h-11 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center bg-white rounded shrink-0">
              <QrCode size={16} className="text-slate-400 mb-0.5" />
              <span className="text-[4px] font-bold text-slate-400 uppercase text-center leading-none">
                QR<br />CODE
              </span>
            </div>
            <div className="flex flex-col justify-end pb-0.5 ml-1">
              <ScanBarcode size={22} className="text-slate-800 mb-1" />
              <p className="text-[6px] font-mono text-slate-500 leading-none">{`SCN-${data.idNumber}`}</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[8px] font-bold text-slate-800 uppercase leading-tight">24/7 Call us on</p>
            <p className="text-[10px] font-black leading-tight" style={{ color: data.color }}>
              +254 118 957 940
            </p>
            <p className="text-[7px] text-slate-500 leading-tight mt-0.5">capitaledgeafrica.co.ke</p>
          </div>
        </div>
      </div>

      {/* Found Card Footer */}
      <div
        style={{ backgroundColor: data.color }}
        className="py-2 px-4 text-center shrink-0 transition-colors duration-300"
      >
        <p className="text-[7.5px] text-white font-semibold leading-tight">
          PROPERTY OF CAPITAL EDGE AFRICA.<br />
          If found, please return to: Kindaruma Court, Block A7, Kilimani, Nairobi, Kenya.
        </p>
      </div>
    </div>
  );
}
