import React from "react";
import { AbsoluteFill, Series, Audio, staticFile } from "remotion";
import { TitleCard } from "./scenes/TitleCard";
import { WebsiteChatOpen } from "./scenes/WebsiteChatOpen";
import { PropertySearch } from "./scenes/PropertySearch";
import { CalendarCheck } from "./scenes/CalendarCheck";
import { BookViewing } from "./scenes/BookViewing";
import { HumanHandoff } from "./scenes/HumanHandoff";
import { AgentNotification } from "./scenes/AgentNotification";
import { DataSync } from "./scenes/DataSync";
import { VoiceCall } from "./scenes/VoiceCall";
import { Outro } from "./scenes/Outro";

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Audio src={staticFile("bg-music.mp3")} volume={0.6} />
      <Series>
        {/* Scene 0 — Title Card: 0s–3s (90 frames) */}
        <Series.Sequence durationInFrames={90}>
          <TitleCard />
        </Series.Sequence>

        {/* Scene 1 — Website + Chat Open: 3s–7s (120 frames) */}
        <Series.Sequence durationInFrames={120}>
          <WebsiteChatOpen />
        </Series.Sequence>

        {/* Scene 2 — Property Search: 7s–14s (210 frames) */}
        <Series.Sequence durationInFrames={210}>
          <PropertySearch />
        </Series.Sequence>

        {/* Scene 3 — Calendar Check: 14s–20s (180 frames) */}
        <Series.Sequence durationInFrames={180}>
          <CalendarCheck />
        </Series.Sequence>

        {/* Scene 4 — Book Viewing: 20s–25s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <BookViewing />
        </Series.Sequence>

        {/* Scene 5 — Human Handoff: 25s–30s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <HumanHandoff />
        </Series.Sequence>

        {/* Scene 6 — Agent Notification: 30s–35s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <AgentNotification />
        </Series.Sequence>

        {/* Scene 7 — Data Sync: 35s–40s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <DataSync />
        </Series.Sequence>

        {/* Scene 8 — Voice Call: 40s–45s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <VoiceCall />
        </Series.Sequence>

        {/* Scene 9 — Outro/CTA: 45s–50s (150 frames) */}
        <Series.Sequence durationInFrames={150}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
