// The reference uses a 60-second chapter ruler. The film cuts between beats
// faster than that clock, so each stop also has its own playback duration.
export const chapters = [
  { id: 'home', name: 'Hero', start: 0, durations: [2.75, 2.3] },
  { id: 'about', name: 'About', start: 6.8, durations: [4.6] },
  { id: 'craft', name: 'Craft', start: 13, durations: [2.2, 1.2, 1.3] },
  { id: 'ai', name: 'AI', start: 20.4, durations: [1.8, .85, .85, .85, .85, 1.2] },
  { id: 'projects', name: 'Work', start: 29.6, durations: [3.3, 3.2, 3.3] },
  { id: 'cellogen', name: 'Cellogen', start: 37.5, durations: [7] },
  { id: 'experience', name: 'Path', start: 45.2, durations: [1.8, 1.45, 1.45, 1.45] },
  { id: 'contact', name: 'Contact', start: 53.8, durations: [4.0] },
];

export const stops = chapters.flatMap((chapter, index) => {
  const end = chapters[index + 1]?.start ?? 60;
  const { start, durations } = chapter;
  return durations.map((duration, step) => ({
    ...chapter, index, step, duration,
    time: start + (end - start) * step / durations.length,
    hash: step === 0 ? chapter.id : chapter.id === 'home' ? 'keyboard' : chapter.id + '-' + (step + 1),
  }));
});

export const firstStop = id => stops.findIndex(stop => stop.id === id);
export const twoDigits = n => String(n).padStart(2, '0');
