"use client";

import { useState } from "react";

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
const [bodyZone, setBodyZone] = useState("Рука");
const [tattooStyle, setTattooStyle] = useState("Blackwork");
const [isGenerating, setIsGenerating] = useState(false);
const [generated, setGenerated] = useState(false);
const [selectedConcept, setSelectedConcept] = useState<string | null>(null);
const [showEditor, setShowEditor] = useState(false);
const [tattooSize, setTattooSize] = useState("Medium");
const [tattooColor, setTattooColor] = useState("Black & Grey");
const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];

  if (!file) return;

  const imageUrl = URL.createObjectURL(file);
  setUploadedImage(imageUrl);
};
  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.09),transparent_48%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.9))]" />

      <header className="fixed top-0 left-0 right-0 z-50 px-3 py-3 sm:px-6 sm:py-5">
<div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/20 bg-black/25 px-4 py-3 backdrop-blur-2xl sm:px-5 sm:py-4">  
<div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white text-black font-black">
    T
  </div>

  <div className="text-base font-black tracking-[5px] sm:text-xl sm:tracking-[8px]">
  TATTORA
</div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a className="hover:text-white transition" href="#styles">Возможности</a>
<a className="hover:text-white transition" href="#process">Как работает</a>
<a className="hover:text-white transition" href="#pricing">Тарифы</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:text-white hover:border-white/30 transition">
              RU / EN
            </button>

            <button className="premium-button hidden sm:block rounded-full bg-white px-5 py-2 text-sm font-bold text-black hover:scale-105 transition">
              Начать
            </button>
          </div>
        </div>
      </header>

<section className="animate-fade-up relative z-10 flex min-h-screen flex-col items-center justify-center px-8 pt-28 text-center">        <div className="mb-5">
          <span className="border border-zinc-800 px-4 py-2 rounded-full text-xs tracking-[4px] text-zinc-400">
            PREMIUM AI TATTOO PLATFORM
          </span>
        </div>

        <h1 className="text-[64px] sm:text-8xl md:text-[170px] font-black tracking-[-4px] md:tracking-[-10px] leading-none mb-6">
  TATTORA
</h1>

<p className="max-w-3xl text-zinc-500 text-base sm:text-xl md:text-2xl leading-relaxed mb-10">         
   Татуировка — это навсегда.

Создавай концепции, примеряй их на своем теле и принимай решение уверенно еще до визита к мастеру.
        </p>

        <div className="flex w-full max-w-md flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row">
          <button className="premium-button px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition-all duration-300">
            Создать татуировку
          </button>

          <button className="px-8 py-4 rounded-2xl border border-zinc-700 hover:border-zinc-400 transition-all duration-300">
            Посмотреть примеры
          </button>
        </div>
        <div className="mt-14 w-full max-w-4xl rounded-[36px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
  <div className="grid gap-4 md:grid-cols-3">
    {["UPLOAD", "STYLE", "PREVIEW"].map((item, index) => (
      <div
        key={item}
className="glow-card rounded-[28px] border border-white/10 bg-black/40 p-6 text-left"      >
        <p className="mb-10 text-xs tracking-[4px] text-zinc-600">
          0{index + 1}
        </p>

        <h3 className="mb-2 text-xl font-bold">
          {item}
        </h3>

        <p className="text-sm text-zinc-500">
          {index === 0 && "Загрузи фото тела"}
          {index === 1 && "Выбери стиль тату"}
          {index === 2 && "Получи AI-визуализацию"}
        </p>
      </div>
    ))}
  </div>
</div>
      </section>
<section id="process" className="relative z-10 px-6 pb-32 scroll-mt-32">
    <div className="mx-auto max-w-7xl">
    <div className="mb-12 text-center">
      <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
        PROCESS
      </p>
      <h2 className="text-4xl md:text-6xl font-bold">
        Как работает TATTORA
      </h2>
    </div>

    <div className="grid gap-5 md:grid-cols-3">
      {[
        ["01", "Загрузи фото", "Добавь фото руки, ноги, спины или другой зоны тела."],
        ["02", "Выбери стиль", "Chicano, Blackwork, Realism, Japanese, Minimal и другие направления."],
        ["03", "Получи результат", "ИИ создаст визуализацию татуировки прямо на твоем теле."],
      ].map(([num, title, text]) => (
        <div
          key={num}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:bg-white/[0.06] transition"
        >
          <div className="mb-8 text-sm text-zinc-500">{num}</div>
          <h3 className="mb-4 text-2xl font-bold">{title}</h3>
          <p className="text-zinc-400 leading-relaxed">{text}</p>
        </div>
      ))}
    </div>
  </div>
</section>
<section id="styles" className="relative z-10 px-6 pb-32 scroll-mt-32">
    <div className="mx-auto max-w-7xl">
    <div className="mb-12">
      <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
        STYLES
      </p>
      <h2 className="max-w-3xl text-4xl md:text-6xl font-bold">
        Выбери направление Остальное сделает ИИ
      </h2>
    </div>

    <div className="grid gap-5 md:grid-cols-5">
      {["Chicano", "Blackwork", "Realism", "Japanese", "Minimal"].map((style) => (
        <button
          key={style}
          className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-left hover:bg-white hover:text-black transition-all duration-300"
        >
          <div className="mb-16 text-xs tracking-[3px] text-zinc-500 group-hover:text-zinc-700">
            STYLE
          </div>
          <div className="text-xl font-bold">
            {style}
          </div>
        </button>
      ))}
    </div>
  </div>
</section>
<section className="relative z-10 px-6 pb-32">
  <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-white/[0.03] p-8 md:p-12">
    <div className="grid gap-10 md:grid-cols-2 md:items-center">
      <div>
        <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
          UPLOAD
        </p>

        <h2 className="mb-6 text-4xl md:text-6xl font-bold">
          Загрузи фото тела
        </h2>

        <p className="max-w-xl text-zinc-400 text-lg leading-relaxed">
          Добавь фото руки, ноги, спины или другой зоны. TATTORA подготовит основу для будущей AI-визуализации татуировки.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
  {["Рука", "Нога", "Спина", "Грудь"].map((zone) => (
    <button
      key={zone}
      onClick={() => setBodyZone(zone)}
      className={`rounded-full border px-4 py-3 text-sm font-bold transition ${
        bodyZone === zone
          ? "border-white bg-white text-black"
          : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/30 hover:text-white"
      }`}
    >
      {zone}
    </button>
  ))}
</div>
      </div>
      <div className="mt-6">
  <p className="mb-3 text-sm text-zinc-500">
    Стиль татуировки
  </p>

  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
    {["Blackwork", "Chicano", "Realism", "Japanese", "Minimal", "Dark Art"].map((style) => (
      <button
        key={style}
        onClick={() => setTattooStyle(style)}
        className={`rounded-full border px-4 py-3 text-sm font-bold transition ${
          tattooStyle === style
            ? "border-white bg-white text-black"
            : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/30 hover:text-white"
        }`}
      >
        {style}
      </button>
    ))}
  </div>
</div>

      <div className="rounded-[32px] border border-dashed border-white/20 bg-black/25 p-10 text-center hover:border-white/50 transition">
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] text-3xl">

  {uploadedImage ? (
    <img
      src={uploadedImage}
      alt="Preview"
      className="h-full w-full object-contain bg-black"
    />
  ) : (
    "+"
  )}

</div>

        <h3 className="mb-3 text-2xl font-bold">
          Перетащи фото сюда
        </h3>

        <p className="mb-6 text-zinc-500">
          JPG, PNG или WEBP до 10MB
        </p>
{uploadedImage && (
  <div className="mb-6 overflow-hidden rounded-3xl border border-white/10">
    <img
      src={uploadedImage}
      alt="Uploaded Preview"
      className="max-h-[420px] w-full object-contain bg-black"
    />
  </div>
)}
        <label className="inline-block cursor-pointer rounded-full bg-white px-6 py-3 font-bold text-black hover:scale-105 transition">
  Выбрать файл

  <input
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
    className="hidden"
  />
</label>
<button
  onClick={() => {
    alert(
      `Зона: ${bodyZone}\nСтиль: ${tattooStyle}\nФото загружено: ${uploadedImage ? "Да" : "Нет"}`
    );
  }}
  className="mt-4 rounded-full border border-white/20 px-6 py-3 font-bold text-white hover:bg-white hover:text-black transition"
>
  Проверить данные
</button>
<div className="mt-6 rounded-[28px] border border-white/10 bg-black/40 p-5 text-left backdrop-blur-xl">
  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
    <p className="text-xs font-bold tracking-[4px] text-zinc-500">
      AI INPUT
    </p>

    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">
      READY
    </span>
  </div>

  <div className="grid gap-3 text-sm">
    <div className="flex items-center justify-between">
      <span className="text-zinc-500">Body zone</span>
      <span className="font-bold text-white">{bodyZone}</span>
    </div>
    <div className="mt-2 flex items-center justify-between">
  <span className="text-zinc-500">Color</span>
  <span>{tattooColor}</span>
</div>

    <div className="flex items-center justify-between">
      <span className="text-zinc-500">Tattoo style</span>
      <span className="font-bold text-white">{tattooStyle}</span>
    </div>

    <div className="flex items-center justify-between">
      <span className="text-zinc-500">Image status</span>
      <span className="font-bold text-white">
        {uploadedImage ? "Uploaded" : "Not uploaded"}
      </span>
    </div>
   <button
  onClick={() => {
    setIsGenerating(true);
    setTimeout(() => {
  document.getElementById("result")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}, 100);
setTimeout(() => {
  setIsGenerating(false);
  setGenerated(true);
}, 2500);
  }}
  className="mt-6 w-full rounded-[20px] bg-white py-4 text-lg font-black text-black transition hover:scale-[1.02] disabled:opacity-50"
  disabled={!uploadedImage || isGenerating}
>
  {isGenerating
    ? "ГЕНЕРАЦИЯ..."
    : "СГЕНЕРИРОВАТЬ ТАТУИРОВКУ"}
</button>
  </div>
</div>
      </div>
    </div>
  </div>
</section>
<section id="result" className="relative z-10 px-6 pb-32 scroll-mt-32">
    <div className="mx-auto max-w-7xl">
    <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
          RESULT
        </p>

        <h2 className="max-w-3xl text-4xl md:text-6xl font-bold">
          Получи 4 варианта будущей татуировки
        </h2>
        {isGenerating && (
  <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
    <div className="mb-6 text-5xl animate-pulse">
      ⚡
    </div>

    <h3 className="mb-3 text-2xl font-bold">
      Генерация концептов...
    </h3>

    <p className="text-zinc-500">
      Анализируем фото, стиль и зону тела
    </p>
  </div>
)}
        {generated && (
  <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
    <p className="text-sm tracking-[4px] text-zinc-500">
      GENERATION COMPLETE
    </p>
    <p className="mt-2 text-xl font-bold">
      Концепты готовы для зоны: {bodyZone} / стиль: {tattooStyle}
    </p>
    {selectedConcept && (
  <>
    <div className="mt-4 rounded-2xl border border-white/10 bg-black/30 p-4">
      <p className="text-sm text-zinc-500">
        Выбранный концепт
      </p>

      <p className="mt-1 text-lg font-bold">
        Concept {selectedConcept}
      </p>
    </div>

    <button
  onClick={() => setShowEditor(true)}
  className="mt-4 w-full rounded-[20px] bg-white py-4 text-lg font-black text-black transition hover:scale-[1.02]"
>
      ПРОДОЛЖИТЬ С ЭТИМ КОНЦЕПТОМ
    </button>
  </>
)}
  </div>
)}
      </div>

      <button className="w-fit rounded-full border border-white/20 px-6 py-3 text-zinc-300 hover:border-white/40 hover:text-white transition">
        Сгенерировать снова
      </button>
    </div>

    <div className="grid gap-5 md:grid-cols-4">
      {["01", "02", "03", "04"].map((item) => (
        <div
  key={item}
  className={`group overflow-hidden rounded-[32px] border transition ${
    selectedConcept === item
      ? "border-white bg-white/[0.08]"
      : "border-white/10 bg-white/[0.03] hover:border-white/30"
  }`}
       >
          <div className="flex aspect-[3/4] items-center justify-center bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.14),rgba(255,255,255,0.02)_45%,transparent_80%)]">
            <div className="text-center">
  <div className="mb-3 text-xs tracking-[4px] text-zinc-500">
    AI PREVIEW
  </div>

  {generated && uploadedImage ? (
  <img
    src={uploadedImage}
    alt="Generated Preview"
    className="h-full w-full object-cover"
  />
) : (
  <span className="text-5xl font-black text-white/20 group-hover:text-white/40 transition">
    {item}
  </span>
)}
</div>
          </div>

          <div className="flex items-center justify-between p-5">
            {selectedConcept === item && (
  <span className="rounded-full border border-white/20 px-3 py-1 text-xs font-bold tracking-[2px] text-white">
    SELECTED
  </span>
)}
            <div>
<p className="text-sm text-zinc-500">
  Generated by AI
</p><h3 className="font-bold">
  Concept {item} · {tattooStyle}
</h3>        
</div>

            <button
  onClick={() => setSelectedConcept(item)}
  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
    selectedConcept === item
      ? "bg-zinc-900 text-white"
      : "bg-white text-black hover:scale-105"
  }`}
>
  {selectedConcept === item ? "Выбрано" : "Выбрать"}
</button>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
<section id="pricing" className="relative z-10 px-6 pb-32 scroll-mt-32">
    <div className="mx-auto max-w-7xl">
    <div className="mb-12 text-center">
      <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
        PRICING
      </p>

      <h2 className="text-4xl md:text-6xl font-bold">
        Простая монетизация с первого дня
      </h2>
    </div>

    <div className="grid gap-5 md:grid-cols-3">
      {[
        ["Start", "$9", "Для первых идей и быстрых концептов"],
        ["Pro", "$29", "Для тату-мастеров и частой работы"],
        ["Studio", "$79", "Для студий, команд и потока клиентов"],
      ].map(([name, price, text]) => (
        <div
          key={name}
          className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 hover:bg-white hover:text-black transition-all duration-300"
        >
          <p className="mb-6 text-sm tracking-[4px] text-zinc-500">
            {name}
          </p>

          <h3 className="mb-4 text-5xl font-black">
            {price}
          </h3>

          <p className="mb-8 text-zinc-400">
            {text}
          </p>

          <button className="w-full rounded-full bg-white px-6 py-3 font-bold text-black border border-black/10">
            Выбрать тариф
          </button>
        </div>
      ))}
    </div>
  </div>
</section>
<section className="relative z-10 px-6 pb-10">
  <div className="mx-auto max-w-7xl overflow-hidden rounded-[40px] border border-white/10 bg-white text-black">
    <div className="px-8 py-16 text-center md:px-16 md:py-24">
      <p className="mb-5 text-sm font-bold tracking-[5px] text-zinc-500">
        START NOW
      </p>

      <h2 className="mx-auto mb-4 max-w-4xl text-5xl font-black tracking-tight md:text-7xl">
  Татуировка — это навсегда
</h2>

<p className="mx-auto mb-8 text-2xl md:text-4xl font-bold text-zinc-700">
  Решение должно быть точным
</p>

      <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-600">
        TATTORA помогает клиентам и мастерам быстрее находить идею, визуализировать результат и принимать уверенное решение.
      </p>

      <button className="rounded-full bg-black px-8 py-4 font-bold text-white hover:scale-105 transition">
        Создать первую татуировку
      </button>
    </div>
  </div>
</section>
<section className="relative z-10 px-6 pb-32">
  <div className="mx-auto max-w-7xl">
    <div className="mb-12 text-center">
      <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
        BEFORE / AFTER
      </p>

      <h2 className="text-4xl md:text-6xl font-bold">
        Посмотри результат до сеанса
      </h2>
    </div>

    <div className="grid gap-6 md:grid-cols-2">

      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03]">
        <div className="flex aspect-[4/5] items-center justify-center">
          <div className="text-center">
            <div className="mb-4 text-xs tracking-[4px] text-zinc-500">
              BEFORE
            </div>

            <div className="text-7xl opacity-20">
              👤
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 p-5">
          Фото клиента
        </div>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03]">
        <div className="flex aspect-[4/5] items-center justify-center bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.12),transparent_70%)]">
          <div className="text-center">
            <div className="mb-4 text-xs tracking-[4px] text-zinc-500">
              AFTER
            </div>

            <div className="text-7xl opacity-30">
              ⚡
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 p-5">
          AI визуализация татуировки
        </div>
      </div>

    </div>
  </div>
</section>
<footer className="relative z-10 border-t border-white/10 px-6 py-10">
  <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

    <div>
      <h3 className="text-xl font-black tracking-[6px]">
        TATTORA
      </h3>

      <p className="mt-2 text-sm text-zinc-500">
        Premium AI Tattoo Platform
      </p>
    </div>

    <div className="flex gap-6 text-sm text-zinc-500">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="#">Contact</a>
    </div>

  </div>
</footer>
{showEditor && (
  <section className="relative z-10 px-6 pb-32">
    <div className="mx-auto max-w-7xl rounded-[40px] border border-white/10 bg-white/[0.03] p-8 md:p-12">
      <div className="mb-10">
        <p className="mb-4 text-sm tracking-[5px] text-zinc-500">
          EDITOR
        </p>

        <h2 className="text-4xl md:text-6xl font-bold">
          Настрой выбранный концепт
        </h2>

        <p className="mt-4 max-w-2xl text-zinc-500">
          Concept {selectedConcept} · {tattooStyle} · {bodyZone}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-4">
        {["Small", "Medium", "Large", "Full sleeve"].map((size) => (
          <button
            key={size}
            onClick={() => setTattooSize(size)}
            className={`rounded-3xl border p-6 text-left transition ${
              tattooSize === size
                ? "border-white bg-white text-black"
                : "border-white/10 bg-black/30 hover:bg-white hover:text-black"
            }`}
          >
            <p className="mb-10 text-xs tracking-[4px] text-zinc-500">
              SIZE
            </p>
            <h3 className="text-xl font-bold">{size}</h3>
          </button>
        ))}
      </div>

      <div className="mt-8">
        <p className="mb-3 text-sm text-zinc-500">
          Цвет
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          {["Black & Grey", "Color"].map((color) => (
            <button
              key={color}
              onClick={() => setTattooColor(color)}
              className={`rounded-2xl border p-4 transition ${
                tattooColor === color
                  ? "border-white bg-white text-black"
                  : "border-white/10 bg-black/30"
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-3xl border border-white/10 bg-black/30 p-5">
        <p className="mb-3 text-xs tracking-[4px] text-zinc-500">
          CONFIGURATION
        </p>

        <div className="flex items-center justify-between">
          <span className="text-zinc-500">Concept</span>
          <span>{selectedConcept}</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-zinc-500">Style</span>
          <span>{tattooStyle}</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-zinc-500">Body zone</span>
          <span>{bodyZone}</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-zinc-500">Size</span>
          <span>{tattooSize}</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-zinc-500">Color</span>
          <span>{tattooColor}</span>
        </div>
      </div>

      <button className="mt-8 w-full rounded-[22px] bg-white py-4 text-lg font-black text-black transition hover:scale-[1.02]">
        ПОДГОТОВИТЬ ФИНАЛЬНЫЙ ЭСКИЗ
      </button>
    </div>
  </section>
)}
    </main>
  );
}