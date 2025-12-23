// Animasyon yardımcı fonksiyonları

// Loading ekranı için mistik bekleme sesi - Pusula için
export const playLoadingSound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Ana melodi - mistik, keşif temalı
    const playNote = (freq: number, startTime: number, duration: number, volume: number = 0.15) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.value = freq;
      
      filter.type = 'lowpass';
      filter.frequency.value = 2000;
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.1);
      gainNode.gain.linearRampToValueAtTime(volume * 0.7, startTime + duration * 0.6);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };
    
    // Arka plan pad sesi - sürekli ambient
    const createPad = (freq: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const oscillator2 = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      
      oscillator.connect(filter);
      oscillator2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator2.type = 'triangle';
      oscillator.frequency.value = freq;
      oscillator2.frequency.value = freq * 1.5; // Beşli aralık
      
      filter.type = 'lowpass';
      filter.frequency.value = 800;
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.08, startTime + 0.3);
      gainNode.gain.linearRampToValueAtTime(0.08, startTime + duration - 0.5);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
      
      oscillator.start(startTime);
      oscillator2.start(startTime);
      oscillator.stop(startTime + duration);
      oscillator2.stop(startTime + duration);
    };
    
    const now = audioContext.currentTime;
    
    // Ambient pad (2.5 saniye boyunca)
    createPad(196, now, 2.5); // G3 - temel nota
    
    // Melodik notalar - yükselen, umut verici
    playNote(392, now + 0.0, 0.6, 0.12);   // G4
    playNote(440, now + 0.5, 0.6, 0.12);   // A4
    playNote(494, now + 1.0, 0.6, 0.12);   // B4
    playNote(523, now + 1.5, 0.8, 0.15);   // C5
    playNote(587, now + 2.0, 0.5, 0.10);   // D5
    
    return audioContext;
  } catch (e) {
    console.log('Audio not supported');
    return null;
  }
};

// Loading ekranı için mistik bekleme sesi - Pusula Kids için (daha neşeli)
export const playLoadingSoundKids = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playNote = (freq: number, startTime: number, duration: number, volume: number = 0.15) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.value = freq;
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume, startTime + 0.05);
      gainNode.gain.linearRampToValueAtTime(volume * 0.6, startTime + duration * 0.5);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };
    
    // Arka plan - sıcak, neşeli
    const createWarmPad = (freq: number, startTime: number, duration: number) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();
      
      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'triangle';
      oscillator.frequency.value = freq;
      
      filter.type = 'lowpass';
      filter.frequency.value = 1200;
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.1, startTime + 0.2);
      gainNode.gain.linearRampToValueAtTime(0.1, startTime + duration - 0.3);
      gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + duration);
    };
    
    const now = audioContext.currentTime;
    
    // Sıcak arka plan
    createWarmPad(262, now, 2.5); // C4
    
    // Neşeli, çocuksu melodi - Major pentatonik
    playNote(523, now + 0.0, 0.4, 0.15);   // C5
    playNote(587, now + 0.35, 0.4, 0.15);  // D5
    playNote(659, now + 0.7, 0.4, 0.15);   // E5
    playNote(784, now + 1.05, 0.5, 0.18);  // G5
    playNote(880, now + 1.5, 0.4, 0.15);   // A5
    playNote(784, now + 1.9, 0.6, 0.12);   // G5
    
    return audioContext;
  } catch (e) {
    console.log('Audio not supported');
    return null;
  }
};

// Sonuç hazır olduğunda çalan ses
export const playResultReadySound = () => {
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const playChime = (freq: number, startTime: number, duration: number, volume: number = 0.2) => {
      const oscillator = audioContext.createOscillator();
      const oscillator2 = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      oscillator2.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator2.type = 'triangle';
      oscillator.frequency.value = freq;
      oscillator2.frequency.value = freq * 2; // Oktav üstü
      
      gainNode.gain.setValueAtTime(volume, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      
      oscillator.start(startTime);
      oscillator2.start(startTime);
      oscillator.stop(startTime + duration);
      oscillator2.stop(startTime + duration);
    };
    
    const now = audioContext.currentTime;
    
    // Zafer melodisi - parlak, başarılı
    playChime(523, now, 0.3, 0.2);        // C5
    playChime(659, now + 0.1, 0.3, 0.2);  // E5
    playChime(784, now + 0.2, 0.5, 0.25); // G5
    playChime(1047, now + 0.35, 0.6, 0.2); // C6
    
    return audioContext;
  } catch (e) {
    console.log('Audio not supported');
    return null;
  }
};

export const playSuccessSound = () => {
  // Hafif, pozitif bir başarı sesi
  // HTML5 Audio API kullanarak
  const audio = new Audio();
  audio.volume = 0.3;
  
  // Basit bir beep sesi (Web Audio API ile oluşturulabilir)
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 800; // Yüksek, pozitif ton
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
};

export const playBadgeSound = () => {
  // Rozet kazanınca çalan özel ses
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator1 = audioContext.createOscillator();
  const oscillator2 = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator1.connect(gainNode);
  oscillator2.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // İki tonlu, mutlu bir melodi
  oscillator1.frequency.value = 523.25; // C5
  oscillator2.frequency.value = 659.25; // E5
  oscillator1.type = 'sine';
  oscillator2.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
  
  oscillator1.start(audioContext.currentTime);
  oscillator2.start(audioContext.currentTime);
  oscillator1.stop(audioContext.currentTime + 0.5);
  oscillator2.stop(audioContext.currentTime + 0.5);
};

export const playClickSound = () => {
  // Hafif tıklama sesi
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.frequency.value = 600;
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);
};

