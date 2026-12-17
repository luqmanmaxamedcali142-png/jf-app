// J.F — Jadwaley Naftaada · All-in-One Daily Life Manager
// Single-file Expo app. Paste into Expo Snack as App.js (uses only react-native + @expo/vector-icons).

import React, { useState, useEffect, useContext, createContext, useRef } from 'react';
import {
  View, Text, TextInput, ScrollView, TouchableOpacity, Image, Switch, Modal,
  StyleSheet, Platform, StatusBar, KeyboardAvoidingView, Animated, Vibration,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/* ───────────── Theme & helpers ───────────── */
const C = { bg: '#0A1128', card: '#111B3B', card2: '#1A2750', line: '#26356B', text: '#F4EFE0', mute: '#93A0C8', danger: '#FF6B7A', ok: '#3DD6B0' };
const NOTE_COLORS = ['#FFD866', '#7FE3C0', '#FF9AA8', '#8FB4FF', '#C9A4FF', '#FFB26B'];
const ACCENTS = ['#D4AF37', '#EBC96B', '#3DD6B0', '#FF7A8A', '#7FA7FF', '#B58CFF'];
const SERIF = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' });
const PROFILE_PHOTO = 'data:image/jpeg;base64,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xtaisykmR1gRzOq1slU6SUW+BWPJmf6pCSb81dbHZX6ZW2/a842FjvZWCbHe6uctd1ZcdbX0SFV5s26rjaXO05K03QjvstjR0xffa25J2A6ruRxaysNpxJN67NiYMz3dB/PkvqLCKSKhwikpoYxHGyJoDRy01/NfLFPVx1NfT0VPfyPNbd3N5va/t0X1kxoYwNGwFl3GOlSIl105EREBQpS6AiIgKFKIIRSoQEREBERAREQFKhSgIiICIiAiIgIiICIiAiIgIiICHUWREHx9xJA+kx+sY05XRzvAtpazircOKjEAIqkgVI2cR8f9f1W24/YwcaYsI7Fv2qTb3K42WOxuN1n321/G5eD81McgBsdlh0lb5jfLmNn8nfxf1V/VrrgnoudR3msoXcRrp1VxrDfXUKzE4u5rOhZsXLO+ms9pjp8wFtjysspuHte3S1+irgsLLKjkawm2lwufk7mIwThTgLuIsFZfStaTYDTmtu+RrnWuT7rGlsQSnyp8I1Tow3S/5KwY7OIus+ZrdTbXosN510urK5sWHixVg6u7q9K6wVkG13H6ld5jPVXY472LiA0akrGrMYdMDTUxLYj8Tv4/6LDrK50w8mE2j5kfi/orMMetytGX26fhGn8/HsPj5uqYx/3BfXS+UeB3Mj4nwx0mjBUx5j0GYL6tBBGi6y419pREXTkREQEREBERAREQEREEIiICIiCUREBERAREQEREBERAREQEREBERARFCCSVyMnF8WI49W4PhhEjaJn+aqB8LXk2DG9TobnlstT4tcbnhbABR0MuXE64FsbgdYo/xP8AfkO/suY8Hqc/8K1FU6/mVVS92Y63DRlH53Qeb8YNI4oxAEa+e5c86MOBuF0nF8UreJ65swIf5pvdaFzcuyy19vRmemtlhIJIV+lqsxEUriHcnX391ckZfZYksNrlTqWNvG7K6x3WU2YtIubjktHT12S0dRctGzr6hbFpcY8zCHsOxabqXLvO25hnDjvbur5m2N91o45izk4HksptVYXO/RcfFpNtkZgOuytPn6aAaBYX2ppCsvqbsswXTh8l+ab8N9zrbYrHdIbXvssYvJ11uqJJWxRl8zg0H6n2VmXF3Fx77guOgGpK1FVWOncWR6Mvv1UVVW+pdlHpjv8AD191EcPbVaT0yvshivqVnRxgBUsZa2ivsGqjuRuuGXiPGaVzjYCVp/NfQ/8AxdFg1dh1JiWWOkrSYoqknRknJruxGx6jVfPfDNI+rx2jgYLukmaPzuvVfFOiFRwTV5R6qYsmHyNj+RK0x9Md/b19F5T4N8fHHsL/AMExKfNiNI37pzz6poh+pbz7W7r1VdOEoiICIiAiIgIihBKIiAoUqEBERAuiIglERAREQEREBERAREQEREBEQmyBdcdx1x/QcHUYZ6ajEpW/c019v9zujf1Wp4+8VKDhuOWgwx8dXitspsbxwHq48z/t+q+dcSxOqxOumrq2Z89TK7M+R5uSUFziTHa3H8Wmr6+czTPOrjsANgByA6L3/wAP6E4bwnhlOb5vID3e7vUf1XzUwB8jGn8TgD8yvrDDY2x00LWCwawAfIKjhPFfhrM2LHadmwEdTbp+F37fReSmPWxX1TLTw11JJTVEbZIpGlrmuGhB5L5+4x4Wm4YxowWc+jlu6nkPMc2nuP6rLyT9a+PX45V0VrqxLDe62WXkQrEsehssut+NHPFYmwKtwzT0rs0T3N6jkfktnLDptdYb4vqu5WVyyGYy4i00LHG27dCqhiNO7+Np7ha8sHsVSI+4K6c+2zFdFa4JB/5UOIRM3Bd2ssIM9CtuBPRPR7Zc2LSkWhjawfxO1P8AJa97pJ35nvLndSVcEdzYC4V1sXZTpJ1bjYeiz4o9AVbjiuLW1WfFFbVc2tMxaDOiuRtJ5K+2Nbvhfhup4lxqOgpw5sQs6olA/wBNn8zsFJerfU67Pwm4cfLUy47O20EN44Lj43fiPsNvcldvxDA2uw2tp3NBbNC9lj3C3kFHT4Xh8NBSRiOGFgaxo5Ba2rbe47L05nI82r2vlrC6+pwfFIaqnlkiqIH3a9hsWkL6X4D8T6PiMRYfibo6XFCLMubMqO7ejv8Ab9F82Y9CKfHsQjaNGVDwP/kVaZUO8ljg4h7NtdkqPty6LwXw+8ZZKVrMM4lkfLALCOsAzPZ2f/EO+/uvcaGvpMSpI6uhqI6inkF2yRODmlQZKIiAiIgIiICIiAoUoghERAREQSihSgIiICIiAiIgIixMQxShwmldVYhVQ00Dd3yvDR/VBlqmSRkTHPe5rWNFy5xsAPdeScR+OmGUeeHA6R9ZILgTzeiMHqBufyXkPEXHWPcTSH/EK974+ULfTG32aNPrdB9AY/4tcMYJniiqTiFS3Ty6XVt+79vpdeUcTeMeP4xFJT0To8NpnixEGshH/OdvlZeYh7nG7nHRQ5x6qiqSUucSTdWnPuFBKoNz7ILjHZXMd0cD+a+ssMdmpYXDZzAfqF8mtbdh6r6m4RqhX8M4ZUjXPTMv72srB0celli45gNFxHhUlDWsu12rHj4o3cnDuFlsFrWWQ02UsI+aOJOHcQ4XxQ0Vc27DcwztHplHUd+o5LUWHW9+q+ocZwXD8fw99HiFO2aJ2ovoWnqDyK8G4t4HxDhOpfK0OqcNcfROB8PRruh77FefeOe49GPJ31XJSRjnp0WHLFY6BbNxY4dNLaLHkZrYG64la2NY6MncWCoMTSf6LYeV/wDSodERyXfXHGI1uVpCgxg7BZOX+7KRHyN06nGMIyBsrzGXtqr3k9ldYxoOylrqZI4gACQCbq+Gjpr7qAWsGq2eA8P4lxNiIo8PivbWSVw9Eberj+3Ncz26vIt4NhFdj+Jx4fh8WeZ+5Pwsbzc48gvofhnhmj4UwZlHTgPld6ppiLGR3X26DkqeFuFcP4Sw3yKVueZ9jNO4eqQ9+g6Bbd7i7fZejGOPLvfyY0pubrXVQ9DitnINNFrK8hjDystWb5e4meH8SYoRsal/6rUxusSORWbi0vn4nVzfxzPd9XFa4nVcqyA4tNwtthHE2K4JL5mHYhUUrjv5UhaD7jY/NaPNrqgOqD2jh/xzximLWYxTQ18OxkYPKk/LQ/QL1LAvE/hbHMjGV4pKh2nk1X3Zv2Ox+q+TI5C1ZLZTbfRB9ste17Q5pBadQQbgqpfJPD3HGP8ADbx/h2IyMivcwSeuM/8ASf2svWMA8cqGcMixyhfTvOhnpvWz5tOo+V04PXkWuwjHsLx6m+0YXXQ1UfPy3at9xuPmtioCIiAiIghERAREQSihSgIiICItdjGO4ZgNGarE62KmiGxedXdgNyfZBsVrcZx/C+H6T7TildDTR8s7tXew3PyXjnFnjpM/zKbh2n8hm32mdoLz3a3YfO68fxLGa7Fqt9VXVc1TM/d8ri4q8Hs/E3juMskHD1HY7CqqR+YZ/M/JePYxxDimO1bqnEq6aplJ0Mjr27AbAey1RJO6IqS5U7qd0GpVFdrBUOVR10VDtFBSdlTzUnqiIusIsdfZfQfhDXmq4MgicbmnkfF8r3H5FfPIN9Pwr2LwTrg2TFKEnSzJmjp+E/skHt0YuFfy6LGifpdZbSHBVIpDSFTUU0NXBJBPG2SKRuV7Hi4cOhCvgKbKK8J458OJsEdJiWDxumoPikhGr4e46t/MLzsOa/XS6+t3sa5pBFwV5Rxx4X+fJJieAxMbM4l0lKNA89W9D25rHfj/AGN8eX8ryINHMCypdH0ICqkJie+KVjo5WuIc1wIII5Hoq2NztAvZYt+MUgZgLWVYb0Gn6rIezLqTr2Chthe6dOLJbc2Vpzgw91elkaNAdTyXWcD+H9VxVUNq6sOhwtp9TwLOmI/C3t1P7q5lqask6weDuDK/i2t9F4qFjrS1JGg/2t6u/RfQmC4Jh/D2Gx0VBAIom6k83nmSeZWVh2HUuFUMVHRwMhgibZjGCwCyMt16M5mXl3u6WCHP1UFhWRl5Kh1hdaM6xnM3XL8ZVX2LhzEKnYx07yPe2i6mV9gvPvFOqNPwVW2dbzS2L6u/kCqj51lHVY5CyHNOoVp11y6WwbFSCo66ICguAq6xytA3HZVA6orKDvT3VQeeqx2lVhBsqDFKvDqptRR1MtPM34ZInFrh8wvT+HfG7FKIshxqBlfCNDK2zJR+x/JePgqQ43QfXfDvHOAcTNaKCuYJyNaeX0SD5Hf5XXRr4oiqXxODmOcCDcEG1l6Dw14v8Q4LkhqpRiVKNMlQTnA7P3+t04j6WULgcH8X+F8TY0VM8mHzHds7CW3/AOYafWy7ShxOgxOPzKGsp6lnWGQO/RQZSIiAiIglFrcXx/CsApjUYpXQ0sdtPMdq72G5+S8m4l8dQ3PBw9RdvtNV+zB+5+SD2aephpYXTVE0cUTd3yODWj5lcTjPi1wvheZsNS+vlH4aZt2//I2H0uvnXHOK8Xx+oM2J4hNUm9w17vS32bsPotG+pcdL6e6vB7PjnjxiEjHR4XQQUt9nyO8xw/QfqvKMXx/EcbrX1eIVctRM78cjrm3QdB2C1RcXKBqgkkkqR3UWUooOyk7IqSdEEgqpvdWZC4R3Z8Spiq2u9Mnpd35oMlUOKqvz6qlyIp5KlxvoFLjsAqXIKmLv/Cmu+yccUsRNm1Ub4T72uPzC8/abFbnAK44bj+HVo/8AYqI3n2Dhf8kH1rECFlRusFaYAWhw1BFwrjRqFajJbsqrKgKsbKKWVLm5hYhVog8/438OaPiUOqadzaXEQPTNb0ydA8c+x3HdeF4lheJ8O176PE6aSCdvJwu1w6tPMdwvrIgHdcfxHV8L4284JiAirCSQchF4Xdncneyz345ppjyXL5yNZflceytSzuIJ5L2mk8G+Hg4ulrcSqLn0sDmR2HyBW+wvwy4VwbFYKgxPkqQCYoaqcSC45hpAuQs54q1vmjzrw/8ADafHHx4ljMUkOHfFHE70vqP3DO/Pl1XvNPTRUsDIYY2MjYAGtY2waBsAOQV1jANRqq7LbOZlhrd1VFlIFlUFC6cKDusSV1nLKKxZBeUJFWXNLtei8l8bakwYThlGCR507pD/ANLbf+S9hA0K8F8cqrPxPQUYPpp6TMfdzj+wXSR5Yd1S5od79VUT9Oaj2XKsd402VB0PZZThmFirTo90EM2UnX3VLLjRRJK1gtu7kAguRusbFXbrGije94kkNrbNCyL9kFV1KpUoqrMpzdFbU3VF9kxB3N+qzKbEaiklEsE8kUjdnxvLT9QtZdTmQel4D4w8TYUWsqJ48RgGmSpHqt2eNfrdeq8OeLvDuOOZBVPdhtU7TLUH7sns/b62XzAHWVxspU4nH2yx7ZGB7HBzSLgg3BRfHdHxPjFBTiCkxStghGzIqhzWj5AonDjX4ji9XiVU+prKmSeZ5u6SVxcT8ysF0pKtE3UIK3G9rfNQN0AUgdUEja6qUKbIptyS6c1F9ERN1SSpulroqgq1JE141V3RN7IjGBmgADfWzoskSF+lrdlWGgG6t/C5BUfZUnuqr3VLuqADqsmE3NlijdZMJsQg+u+Fa0YnwlhdZe7paaMu97WP5hba3qC828GMcFbw1JhUjvvaJ5LO8btfyNx8wvS8vrVRdCqCpCqUVVdWK2tpcOo5aytnjgp4m5nySOs1oVFfX0uGUM1bWzNhpoWF8kjzYNAXzJx74lVPGWJuigL4cIhd9xAdC8j8bx16Dl7oN/x74t12NSyUGAvko8OByumbpLOP/Fvbc8+i4ig4uxrDQBTvpiAb/e0rJP1C1jXB7b/VUSMOXTRB01X4ocZ1bMrsafGzbJDEyMf9oBXOvxnFKipbUyVsrp2OzNlL3Zget73WC4PF9FaJfcaoPb+A/GqSN8WG8VnO0mzMRYNv/wBjf/IfML3CGaKogZNBIySKRocx7HAtcDsQRuviDOW63XeeHvijW8HVTKSrc+pwV7vvId3RX/Ez927H3QfUignRYmGYnR4xh0NfQVDJ6aZuZkjDcEf3yWUgpKsvb6gVfVqTkkKp216BfMninWmu8QcSOa7YckI/6Wi/5kr6UxCpZQ4fPUyfDGwvPyGy+RMVrZMQxesq5/8AUmme93uSrUjBP5qFJ3VKjoRQFN7oMeYSXswaHmphgEfqdq7qryFttkE3RUg2VSCUUJdBN9E5qFKAdVCKSgJmUJpZUVXRU/NEFlRzRFEVqRsiIJBQ7oiBzREQQNlCIgblVgC4REVLjoRYe6su3RERUNlDkRBCuxmxREHqvg7M+LFC9hsftDIz3a9puP8AtB+S+gz+FEVorClEUHh3j/i9ayOgwlkxZRzEySsbpnI2v2HReEMcc+6IlGxp3k6LJLjYIiCl7QbrGljblvbkiIMVxIarDibFEQe+eEuIVOG11PhFO/8AyU0eZ0btbOtfMO5XtqIgpurbtSPdEViVo+LXEYYyK/oe45h1ytLgPqAvkkOLjmO51KIlWIdsotZyIoqNrqURAtqnTuiIGl9k2uiIHJERATmiIHVTyuiIITkURAzFERUf/9k='; // your embedded photo
const DEFAULT_PHOTO = PROFILE_PHOTO;

const DAYS = ['Axad', 'Isniin', 'Talaado', 'Arbaco', 'Khamiis', 'Jimce', 'Sabti'];
const MONTHS = ['Janaayo', 'Febraayo', 'Maarso', 'Abriil', 'Maajo', 'Juun', 'Luuliyo', 'Agoosto', 'Sebtembar', 'Oktoobar', 'Nofembar', 'Desembar'];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const normTime = (s) => {
  const m = /^\s*([01]?\d|2[0-3])[:.]([0-5]\d)\s*$/.exec(s || '');
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : null;
};
const mins = (t) => parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3), 10);
const fmt12 = (t) => {
  const h = parseInt(t.slice(0, 2), 10);
  return `${h % 12 === 0 ? 12 : h % 12}:${t.slice(3)} ${h < 12 ? 'AM' : 'PM'}`;
};
const byTime = (a, b) => mins(a.time) - mins(b.time);
const nowMins = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Subax Wanaagsan' : h < 18 ? 'Maalin Wanaagsan' : 'Habeen Wanaagsan';
};

const Ctx = createContext(null);
const useApp = () => useContext(Ctx);

/* ───────────── PRO: dates & persistent storage ───────────── */
const dstr = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const todayStr = () => dstr(new Date());
const shiftDay = (s, n) => { const [y, m, d] = s.split('-').map(Number); return dstr(new Date(y, m - 1, d + n)); };
const streakOf = (days) => {
  const set = new Set(days);
  let t = todayStr();
  if (!set.has(t)) t = shiftDay(t, -1);
  let n = 0;
  while (set.has(t)) { n += 1; t = shiftDay(t, -1); }
  return n;
};

// Persistent storage. If Snack asks to add "@react-native-async-storage/async-storage", press Add.
// Without it the app falls back to browser localStorage (web) or memory.
let AS = null;
try { const m = require('@react-native-async-storage/async-storage'); AS = m.default || m; } catch (e) { AS = null; }
const hasLS = () => Platform.OS === 'web' && typeof localStorage !== 'undefined';
const STORE_KEY = 'jf_pro_v1';
const storeMode = AS ? 'Qalabka (AsyncStorage)' : hasLS() ? 'Biraawsarka (localStorage)' : 'Xusuusta kaliya — ma kaydsana';
const store = {
  async load() { try { const r = AS ? await AS.getItem(STORE_KEY) : hasLS() ? localStorage.getItem(STORE_KEY) : null; return r ? JSON.parse(r) : null; } catch (e) { return null; } },
  async save(o) { try { const j = JSON.stringify(o); if (AS) await AS.setItem(STORE_KEY, j); else if (hasLS()) localStorage.setItem(STORE_KEY, j); } catch (e) { /* ignore */ } },
  async clear() { try { if (AS) await AS.removeItem(STORE_KEY); else if (hasLS()) localStorage.removeItem(STORE_KEY); } catch (e) { /* ignore */ } },
};

// Real background notifications (app closed). Needs "expo-notifications" — press Add if Snack asks.
// If it is not available the app still works with the in-app alarm screen.
let Notif = null;
try { Notif = require('expo-notifications'); } catch (e) { Notif = null; }
if (Notif && Notif.setNotificationHandler) {
  try {
    // In the foreground the in-app alarm screen takes over, so the system banner stays quiet
    Notif.setNotificationHandler({ handleNotification: async () => ({ shouldShowAlert: false, shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }) });
  } catch (e) { /* ignore */ }
}
async function syncNotifications(items) {
  if (!Notif || Platform.OS === 'web') return 'unavailable';
  try {
    let perm = await Notif.getPermissionsAsync();
    if (perm.status !== 'granted') perm = await Notif.requestPermissionsAsync();
    if (perm.status !== 'granted') return 'denied';
    if (Platform.OS === 'android') {
      await Notif.setNotificationChannelAsync('jf', { name: 'J.F', importance: Notif.AndroidImportance ? Notif.AndroidImportance.MAX : 5, sound: 'default', vibrationPattern: [0, 500, 300, 500] });
    }
    await Notif.cancelAllScheduledNotificationsAsync();
    for (const it of items) {
      const [h, m] = it.time.split(':').map(Number);
      const trigger = Notif.SchedulableTriggerInputTypes
        ? { type: Notif.SchedulableTriggerInputTypes.DAILY, hour: h, minute: m, channelId: 'jf' }
        : { hour: h, minute: m, repeats: true, channelId: 'jf' };
      await Notif.scheduleNotificationAsync({ content: { title: it.title, body: it.body, sound: true }, trigger });
    }
    return 'granted';
  } catch (e) { return 'error'; }
}
const NOTIF_TEXT = {
  granted: 'Waa shaqeynayaa — alarmada iyo salaaddu waa la jadwalay, app-ka xiran ayay ku soo dhacayaan.',
  denied: 'Fasax lama bixin. Ka fur ogeysiisyada Settings-ka telefoonka.',
  unavailable: 'Lama heli karo (ma jiro expo-notifications, ama waa web). Alarm-ka app-ka gudihiisa ayaa shaqeynaya.',
  off: 'Waa la damiyay.',
  error: 'Khalad ayaa dhacay markii la jadwalayay.',
  checking: 'Waa la hubinayaa…',
};



/* ───────────── Initial data ───────────── */
const INIT_PRAYERS = [
  { id: 'p1', name: 'Subax', sub: 'Fajr', time: '04:50' },
  { id: 'p2', name: 'Duhur', sub: 'Dhuhr', time: '12:10' },
  { id: 'p3', name: 'Casar', sub: 'Asr', time: '15:20' },
  { id: 'p4', name: 'Maqrib', sub: 'Maghrib', time: '18:10' },
  { id: 'p5', name: 'Cishe', sub: 'Isha', time: '19:20' },
];
const INIT_ALARMS = [
  { id: 'a1', time: '04:30', label: 'Toosinta Subaxda', on: true },
  { id: 'a2', time: '06:30', label: 'Jimicsi & Quraac', on: false },
];
const INIT_MEALS = [
  { id: 'm1', time: '07:00', label: 'Quraac', note: 'Canjeero, shaah, ukun' },
  { id: 'm2', time: '13:00', label: 'Qado', note: 'Bariis, hilib, salad' },
  { id: 'm3', time: '16:30', label: 'Cunto Fudud', note: 'Miro & caano' },
  { id: 'm4', time: '20:00', label: 'Casho', note: 'Shorbad & rooti' },
];
const INIT_TASKS = [
  { id: 't1', time: '09:00', label: 'Shaqada ugu muhiimsan', done: false },
  { id: 't2', time: '14:00', label: 'Kulan / wicitaan', done: false },
  { id: 't3', time: '17:30', label: 'Jimicsi', done: false },
];
const INIT_NOTES = [
  { id: 'n1', title: 'Ujeedooyinka maanta', body: 'Qor fikradahaaga halkan. ==Qoraalka iftiinka leh== wuu ka muuqdaa kuwa kale.', date: 'Maanta', color: NOTE_COLORS[0], pin: true },
  { id: 'n2', title: 'Liiska wax-soo-iibka', body: 'Bariis, caano, ==miro==, shaah', date: 'Maanta', color: NOTE_COLORS[1], pin: false },
];

/* ───────────── Small shared components ───────────── */
function Pic({ uri, style, fallback = null }) {
  const [bad, setBad] = useState(false);
  if (!uri || bad) return fallback;
  return <Image source={{ uri }} style={style} resizeMode="cover" onError={() => setBad(true)} />;
}

function Avatar({ size = 64 }) {
  const { acc, cfg } = useApp();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, borderWidth: 3, borderColor: acc, backgroundColor: C.card2, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
      <Pic
        key={cfg.photo}
        uri={cfg.photo}
        style={{ width: '100%', height: '100%' }}
        fallback={<Text style={{ color: acc, fontFamily: SERIF, fontWeight: '800', fontSize: size * 0.34 }}>J.F</Text>}
      />
    </View>
  );
}

// Card with the profile photo as a faint watermark behind the content
function Card({ children, style }) {
  const { cfg } = useApp();
  return (
    <View style={[st.card, style]}>
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Pic key={cfg.photo} uri={cfg.photo} style={{ width: '100%', height: '100%', opacity: 0.07 }} />
      </View>
      {children}
    </View>
  );
}

function Head({ title, sub }) {
  const { acc } = useApp();
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={[st.h1, { color: acc }]}>{title}</Text>
      <Text style={st.mute}>{sub}</Text>
    </View>
  );
}

function Segment({ options, value, onChange }) {
  const { acc } = useApp();
  return (
    <View style={st.seg}>
      {options.map((o, i) => (
        <TouchableOpacity key={o} style={[st.segBtn, value === i && { backgroundColor: acc }]} onPress={() => onChange(i)}>
          <Text style={[st.segTxt, value === i && { color: C.bg }]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function IconBtn({ name, onPress, color = C.mute }) {
  return (
    <TouchableOpacity onPress={onPress} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} style={{ padding: 6 }}>
      <Ionicons name={name} size={20} color={color} />
    </TouchableOpacity>
  );
}

function AddBtn({ label, onPress }) {
  const { acc } = useApp();
  return (
    <TouchableOpacity style={[st.addBtn, { borderColor: acc }]} onPress={onPress}>
      <Ionicons name="add-circle" size={20} color={acc} />
      <Text style={[st.addTxt, { color: acc }]}>{label}</Text>
    </TouchableOpacity>
  );
}

// Reusable bottom-sheet editor. onSave(values) returns an error string, or nothing on success.
function Editor({ visible, title, fields, initial, onSave, onClose }) {
  const { acc } = useApp();
  const [v, setV] = useState({});
  const [err, setErr] = useState('');
  useEffect(() => { if (visible) { setV(initial || {}); setErr(''); } }, [visible]);
  const save = () => {
    const e = onSave(v);
    if (e) setErr(e); else onClose();
  };
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.modalWrap}>
        <View style={[st.sheet, { borderColor: acc }]}>
          <Text style={[st.sheetTitle, { color: acc }]}>{title}</Text>
          {fields.map((f) => (
            <View key={f.key} style={{ marginBottom: 10 }}>
              <Text style={st.label}>{f.label}</Text>
              <TextInput
                style={[st.input, f.multiline && { height: 110, textAlignVertical: 'top' }]}
                value={v[f.key] || ''}
                onChangeText={(t) => setV({ ...v, [f.key]: t })}
                placeholder={f.placeholder}
                placeholderTextColor={C.mute}
                multiline={f.multiline}
                keyboardType={f.keyboard || 'default'}
              />
            </View>
          ))}
          {!!err && <Text style={{ color: C.danger, marginBottom: 8 }}>{err}</Text>}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity style={[st.btn, { backgroundColor: C.card2, flex: 1 }]} onPress={onClose}>
              <Text style={{ color: C.text, fontWeight: '700' }}>Jooji</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[st.btn, { backgroundColor: acc, flex: 1 }]} onPress={save}>
              <Text style={{ color: C.bg, fontWeight: '800' }}>Kaydi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/* One list component powers alarms, meals and tasks */
function TimedList({ items, setItems, kind, addLabel, emptyText }) {
  const { acc } = useApp();
  const [ed, setEd] = useState(null); // null | 'new' | item
  const fields = [
    { key: 'time', label: 'Waqtiga (24h, tusaale 06:30)', placeholder: '06:30', keyboard: 'numbers-and-punctuation' },
    { key: 'label', label: kind === 'meal' ? 'Magaca cuntada' : kind === 'alarm' ? 'Magaca alarmka' : 'Hawsha', placeholder: kind === 'meal' ? 'Quraac' : 'Qor halkan' },
    ...(kind === 'meal' ? [{ key: 'note', label: 'Menu / faahfaahin', placeholder: 'Canjeero, shaah…' }] : []),
  ];
  const save = (v) => {
    const t = normTime(v.time);
    if (!t) return 'Waqtigu waa khalad. Isticmaal qaabka 06:30.';
    if (!(v.label || '').trim()) return 'Fadlan geli magac.';
    const base = { time: t, label: v.label.trim(), note: (v.note || '').trim() };
    if (ed === 'new') setItems([...items, { id: uid(), on: true, done: false, ...base }]);
    else setItems(items.map((x) => (x.id === ed.id ? { ...x, ...base } : x)));
    return null;
  };
  const patch = (id, p) => setItems(items.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const sorted = [...items].sort(byTime);

  return (
    <View>
      {sorted.length === 0 && <Text style={[st.mute, { textAlign: 'center', marginVertical: 18 }]}>{emptyText}</Text>}
      {sorted.map((it) => (
        <Card key={it.id} style={st.row}>
          {kind === 'task' && (
            <TouchableOpacity onPress={() => patch(it.id, { done: !it.done })} style={{ marginRight: 10 }}>
              <Ionicons name={it.done ? 'checkmark-circle' : 'ellipse-outline'} size={26} color={it.done ? acc : C.mute} />
            </TouchableOpacity>
          )}
          <View style={{ width: 82 }}>
            <Text style={[st.time, { color: acc }]}>{fmt12(it.time)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[st.rowTitle, it.done && { textDecorationLine: 'line-through', color: C.mute }]}>{it.label}</Text>
            {!!it.note && <Text style={st.mute}>{it.note}</Text>}
          </View>
          {kind === 'alarm' && (
            <Switch value={it.on} onValueChange={(on) => patch(it.id, { on })} trackColor={{ true: acc, false: C.line }} thumbColor={it.on ? '#fff' : '#9aa6cf'} />
          )}
          <IconBtn name="create-outline" onPress={() => setEd(it)} />
          <IconBtn name="trash-outline" color={C.danger} onPress={() => setItems(items.filter((x) => x.id !== it.id))} />
        </Card>
      ))}
      <AddBtn label={addLabel} onPress={() => setEd('new')} />
      <Editor
        visible={!!ed}
        title={ed === 'new' ? addLabel : 'Wax ka beddel'}
        fields={fields}
        initial={ed && ed !== 'new' ? { time: ed.time, label: ed.label, note: ed.note } : { time: '', label: '', note: '' }}
        onSave={save}
        onClose={() => setEd(null)}
      />
    </View>
  );
}

/* ───────────── 1. HOME ───────────── */
function Home({ go }) {
  const { acc, cfg, prayers, alarms, meals, tasks, notes, water, waterN, addGlass, habits, habitDone } = useApp();
  const [now, setNow] = useState(nowMins());
  useEffect(() => { const i = setInterval(() => setNow(nowMins()), 30000); return () => clearInterval(i); }, []);
  const d = new Date();
  const nextOf = (list) => [...list].sort(byTime).find((x) => mins(x.time) >= now);
  const nextPrayer = nextOf(prayers) || [...prayers].sort(byTime)[0];
  const nextAlarm = nextOf(alarms.filter((a) => a.on));
  const nextMeal = nextOf(meals);
  const pending = tasks.filter((t) => !t.done).sort(byTime);
  const doneCount = tasks.length - pending.length;
  const habitsDone = habits.filter(habitDone).length;

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 30 }} showsVerticalScrollIndicator={false}>
      {/* Hero banner */}
      <View style={st.hero}>
        <Pic
          key={'hero' + cfg.photo}
          uri={cfg.photo}
          style={StyleSheet.absoluteFill}
          fallback={
            <View style={[StyleSheet.absoluteFill, { backgroundColor: C.card2, overflow: 'hidden' }]}>
              <View style={{ position: 'absolute', right: -40, top: -50, width: 200, height: 200, borderRadius: 100, borderWidth: 2, borderColor: acc, opacity: 0.35 }} />
              <View style={{ position: 'absolute', right: 30, top: 20, width: 110, height: 110, borderRadius: 55, borderWidth: 1, borderColor: acc, opacity: 0.35 }} />
              <View style={{ position: 'absolute', left: -30, bottom: -60, width: 160, height: 160, borderRadius: 80, backgroundColor: acc, opacity: 0.12 }} />
            </View>
          }
        />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(10,17,40,0.45)' }]} />
        <Text style={[st.heroGreet, { color: acc }]}>{greeting()}</Text>
        <Text style={st.heroDate}>{DAYS[d.getDay()]}, {d.getDate()} {MONTHS[d.getMonth()]} {d.getFullYear()}</Text>
      </View>

      {/* Profile + brand */}
      <View style={st.brandRow}>
        <Avatar size={96} />
        <View style={{ flex: 1, marginLeft: 14, paddingTop: 34 }}>
          <Text style={[st.brandTitle, { color: acc }]}>{cfg.title}</Text>
          <Text style={st.brandSub}>{cfg.subtitle}</Text>
        </View>
      </View>
      <Text style={st.motto}>{cfg.motto}</Text>

      <View style={{ paddingHorizontal: 16 }}>
        <Card style={{ padding: 16 }}>
          <Text style={[st.cardTitle, { color: acc }]}>Jadwalka Maanta</Text>
          <Text style={st.mute}>{greeting()} — waa kan nidaamka maalintaada.</Text>
          <View style={st.sumGrid}>
            <Sum icon="moon" label="Salaadda xigta" val={nextPrayer ? `${nextPrayer.name} · ${fmt12(nextPrayer.time)}` : '—'} onPress={() => go(1)} />
            <Sum icon="alarm" label="Alarmka xiga" val={nextAlarm ? `${fmt12(nextAlarm.time)}` : 'Ma jiro'} onPress={() => go(1)} />
            <Sum icon="restaurant" label="Cuntada xigta" val={nextMeal ? `${nextMeal.label} · ${fmt12(nextMeal.time)}` : 'Maanta way dhammaatay'} onPress={() => go(2)} />
            <Sum icon="checkbox" label="Hawlaha" val={`${doneCount}/${tasks.length} la dhammeeyay`} onPress={() => go(3)} />
          </View>
        </Card>

        <Card style={{ padding: 16, marginTop: 12 }}>
          <Text style={[st.cardTitle, { color: acc }]}>Horumarka Maanta</Text>
          {[
            ['checkbox-outline', 'Hawlaha', `${doneCount}/${tasks.length}`, tasks.length ? doneCount / tasks.length : 0, acc],
            ['water-outline', 'Biyaha', `${waterN}/${water.goal}`, waterN / water.goal, '#6FB7FF'],
            ['flame-outline', 'Caadooyinka', `${habitsDone}/${habits.length}`, habits.length ? habitsDone / habits.length : 0, C.ok],
          ].map(([ic, lb, tx, v, col]) => (
            <View key={lb} style={{ marginTop: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <Ionicons name={ic} size={16} color={col} />
                <Text style={{ color: C.text, flex: 1, marginLeft: 8 }}>{lb}</Text>
                <Text style={{ color: C.mute, fontWeight: '700' }}>{tx}</Text>
              </View>
              <Progress value={v} color={col} />
            </View>
          ))}
          <Tap onPress={() => addGlass(1)} style={[st.bigBtn, { backgroundColor: '#6FB7FF', marginTop: 16 }]}>
            <Ionicons name="water" size={20} color={C.bg} /><Text style={{ color: C.bg, fontWeight: '800' }}>  +1 koob biyo</Text>
          </Tap>
        </Card>

        <Card style={{ padding: 16, marginTop: 12 }}>
          <Text style={[st.cardTitle, { color: acc }]}>Hawlaha ku harsan</Text>
          {pending.length === 0 && <Text style={st.mute}>Dhammaan waa la dhammeeyay. Hambalyo!</Text>}
          {pending.slice(0, 4).map((t) => (
            <View key={t.id} style={st.miniRow}>
              <Text style={[st.miniTime, { color: acc }]}>{fmt12(t.time)}</Text>
              <Text style={{ color: C.text, flex: 1 }}>{t.label}</Text>
            </View>
          ))}
          <Text style={[st.mute, { marginTop: 10 }]}>{notes.length} qoraal ayaa kaydsan</Text>
        </Card>
      </View>
    </ScrollView>
  );
}
function Sum({ icon, label, val, onPress }) {
  const { acc } = useApp();
  return (
    <TouchableOpacity style={st.sum} onPress={onPress}>
      <Ionicons name={icon} size={20} color={acc} />
      <Text style={st.sumLabel}>{label}</Text>
      <Text style={st.sumVal}>{val}</Text>
    </TouchableOpacity>
  );
}

/* ───────────── 2. PRAYER & ALARM ───────────── */
function Prayers() {
  const { acc, prayers, setPrayers, alarms, setAlarms, cfg, setCfg, setRing } = useApp();
  const [ed, setEd] = useState(null);
  const now = nowMins();
  const sorted = [...prayers].sort(byTime);
  const next = sorted.find((p) => mins(p.time) >= now) || sorted[0];
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Salaadda & Toosinta" sub="Waqtiyada salaadda iyo alarmka subaxda" />
      <Text style={st.section}>Salaadda</Text>
      {sorted.map((p) => {
        const isNext = p.id === next.id;
        return (
          <Card key={p.id} style={[st.row, isNext && { borderColor: acc, borderWidth: 1.5 }]}>
            <Ionicons name="moon-outline" size={22} color={isNext ? acc : C.mute} style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={st.rowTitle}>{p.name} <Text style={st.mute}>({p.sub})</Text></Text>
              {isNext && <Text style={{ color: acc, fontSize: 12 }}>Salaadda xigta</Text>}
            </View>
            <Text style={[st.time, { color: acc }]}>{fmt12(p.time)}</Text>
            <IconBtn name="create-outline" onPress={() => setEd(p)} />
          </Card>
        );
      })}
      <Card style={{ padding: 14, marginTop: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Ionicons name="notifications-outline" size={20} color={acc} style={{ marginRight: 10 }} />
          <View style={{ flex: 1 }}>
            <Text style={st.rowTitle}>Ogeysiis salaad</Text>
            <Text style={st.mute}>Alarm ayaa dhawaaqaya marka waqtigu yimaado (app-ka furan)</Text>
          </View>
          <Switch value={cfg.prayerAlert} onValueChange={(on) => setCfg({ ...cfg, prayerAlert: on })} trackColor={{ true: acc, false: C.line }} thumbColor="#fff" />
        </View>
        <TouchableOpacity
          onPress={() => { const d = new Date(); setRing({ kind: 'alarm', label: 'Tijaabo alarm', time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }); }}
          style={{ marginTop: 12 }}>
          <Text style={{ color: acc, fontWeight: '700' }}>🔔 Tijaabi alarmka</Text>
        </TouchableOpacity>
      </Card>
      <Text style={[st.section, { marginTop: 20 }]}>Alarmka & Xusuusinta</Text>
      <TimedList items={alarms} setItems={setAlarms} kind="alarm" addLabel="Ku dar alarm / xusuusin" emptyText="Alarm ma jiro. Ku dar mid cusub." />
      <Editor
        visible={!!ed}
        title={ed ? `Wax ka beddel ${ed.name}` : ''}
        fields={[{ key: 'time', label: 'Waqtiga (24h)', placeholder: '05:10', keyboard: 'numbers-and-punctuation' }]}
        initial={ed ? { time: ed.time } : {}}
        onSave={(v) => {
          const t = normTime(v.time);
          if (!t) return 'Waqtigu waa khalad. Isticmaal qaabka 05:10.';
          setPrayers(prayers.map((p) => (p.id === ed.id ? { ...p, time: t } : p)));
          return null;
        }}
        onClose={() => setEd(null)}
      />
    </ScrollView>
  );
}

/* ───────────── 3. MEALS ───────────── */
function Meals() {
  const { meals, setMeals } = useApp();
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Cuntooyinka" sub="Qorshaha cuntada maalinlaha ah" />
      <TimedList items={meals} setItems={setMeals} kind="meal" addLabel="Ku dar cunto cusub" emptyText="Cunto lama dhigin. Ku dar mid." />
    </ScrollView>
  );
}

/* ───────────── 4. SCHEDULE ───────────── */
function Schedule() {
  const { tasks, setTasks } = useApp();
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Jadwal" sub="Hawlaha maalinta iyo waqtigooda" />
      <TimedList items={tasks} setItems={setTasks} kind="task" addLabel="Ku dar hawl cusub" emptyText="Hawl lama dhigin." />
    </ScrollView>
  );
}

/* ───────────── 4b. NOTES (Qoraallo) ───────────── */
// Text between == and == is shown highlighted
function Rich({ text, size, hl }) {
  const parts = (text || '').split(/(==[^=]+?==)/g);
  return (
    <Text style={{ color: C.text, fontSize: size, lineHeight: size * 1.5 }}>
      {parts.map((p, i) =>
        /^==[^=]+?==$/.test(p)
          ? <Text key={i} style={{ backgroundColor: hl + '66', color: '#fff', fontWeight: '700' }}>{p.slice(2, -2)}</Text>
          : p
      )}
    </Text>
  );
}

function NoteEditor({ note, onSave, onClose }) {
  const { acc, cfg } = useApp();
  const [v, setV] = useState({});
  const [sel, setSel] = useState({ start: 0, end: 0 });
  const [err, setErr] = useState('');
  useEffect(() => {
    if (note) { setV(note === 'new' ? { title: '', body: '', color: cfg.noteColor, pin: false } : { ...note }); setErr(''); setSel({ start: 0, end: 0 }); }
  }, [note]);
  const body = v.body || '';
  const mark = () => {
    const { start, end } = sel;
    if (start === end) setV({ ...v, body: body.slice(0, start) + '==iftiin==' + body.slice(start) });
    else setV({ ...v, body: body.slice(0, start) + '==' + body.slice(start, end) + '==' + body.slice(end) });
  };
  const save = () => {
    if (!(v.title || '').trim() && !body.trim()) { setErr('Qor ugu yaraan cinwaan ama qoraal.'); return; }
    onSave(v);
    onClose();
  };
  return (
    <Modal visible={!!note} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={st.modalWrap}>
        <View style={[st.sheet, { borderColor: v.color || acc }]}>
          <Text style={[st.sheetTitle, { color: v.color || acc }]}>{note === 'new' ? 'Qoraal cusub' : 'Wax ka beddel qoraalka'}</Text>
          <Text style={st.label}>Cinwaan</Text>
          <TextInput style={st.input} value={v.title || ''} onChangeText={(t) => setV({ ...v, title: t })} placeholder="Cinwaanka qoraalka" placeholderTextColor={C.mute} />
          <Text style={[st.label, { marginTop: 10 }]}>Qoraal</Text>
          <TextInput
            style={[st.input, { height: 130, textAlignVertical: 'top' }]}
            value={body}
            onChangeText={(t) => setV({ ...v, body: t })}
            onSelectionChange={(e) => setSel(e.nativeEvent.selection)}
            multiline
            placeholder="Halkan ku qor…"
            placeholderTextColor={C.mute}
          />
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
            <TouchableOpacity onPress={mark} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="color-wand" size={18} color={v.color || acc} />
              <Text style={{ color: v.color || acc, fontWeight: '700' }}>Iftiimi qoraalka la doortay</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setV({ ...v, body: body.replace(/==/g, '') })}>
              <Text style={{ color: C.mute, fontWeight: '700' }}>Ka saar iftiinka</Text>
            </TouchableOpacity>
          </View>
          <Text style={[st.label, { marginTop: 14 }]}>Midabka qoraalka</Text>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            {NOTE_COLORS.map((c) => (
              <TouchableOpacity key={c} onPress={() => setV({ ...v, color: c })}
                style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: c, borderWidth: v.color === c ? 3 : 0, borderColor: '#fff' }} />
            ))}
            <TouchableOpacity onPress={() => setV({ ...v, pin: !v.pin })} style={{ marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name={v.pin ? 'pin' : 'pin-outline'} size={22} color={v.pin ? acc : C.mute} />
              <Text style={{ color: v.pin ? acc : C.mute, fontWeight: '700' }}>Pin</Text>
            </TouchableOpacity>
          </View>
          {!!err && <Text style={{ color: C.danger, marginTop: 10 }}>{err}</Text>}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
            <TouchableOpacity style={[st.btn, { backgroundColor: C.card2, flex: 1 }]} onPress={onClose}><Text style={{ color: C.text, fontWeight: '700' }}>Jooji</Text></TouchableOpacity>
            <TouchableOpacity style={[st.btn, { backgroundColor: acc, flex: 1 }]} onPress={save}><Text style={{ color: C.bg, fontWeight: '800' }}>Kaydi</Text></TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function NotesScreen() {
  const { acc, cfg, notes, setNotes } = useApp();
  const [ed, setEd] = useState(null);
  const [q, setQ] = useState('');
  const patch = (id, p) => setNotes(notes.map((n) => (n.id === id ? { ...n, ...p } : n)));
  const save = (v) => {
    const d = new Date();
    const n = { title: (v.title || '').trim() || 'Aan cinwaan lahayn', body: v.body || '', color: v.color, pin: !!v.pin, date: `${d.getDate()} ${MONTHS[d.getMonth()]}` };
    if (ed === 'new') setNotes([{ id: uid(), ...n }, ...notes]);
    else setNotes(notes.map((x) => (x.id === ed.id ? { ...x, ...n } : x)));
  };
  const list = notes
    .filter((n) => (n.title + ' ' + n.body).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <Head title="Qoraallo" sub="Qor, wax ka beddel, iftiimi oo midabee" />
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.card, borderRadius: 14, borderWidth: 1, borderColor: C.line, paddingHorizontal: 12, marginBottom: 12 }}>
        <Ionicons name="search" size={18} color={C.mute} />
        <TextInput style={{ flex: 1, color: C.text, paddingVertical: 11, paddingHorizontal: 8 }} value={q} onChangeText={setQ} placeholder="Raadi qoraal…" placeholderTextColor={C.mute} />
      </View>
      {list.length === 0 && <Text style={[st.mute, { textAlign: 'center', marginVertical: 18 }]}>{q ? 'Wax lagama helin.' : 'Qoraal ma jiro. Bilow mid cusub.'}</Text>}
      {list.map((n) => {
        const col = n.color || acc;
        const fill = cfg.noteStyle === 'fill';
        return (
          <Card key={n.id} style={{ padding: 14, marginBottom: 10, borderLeftWidth: 6, borderLeftColor: col, ...(fill ? { backgroundColor: col + '22', borderColor: col } : {}) }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => patch(n.id, { pin: !n.pin })} style={{ marginRight: 6 }}>
                <Ionicons name={n.pin ? 'pin' : 'pin-outline'} size={18} color={n.pin ? col : C.mute} />
              </TouchableOpacity>
              <Text style={[st.rowTitle, { flex: 1, color: col }]}>{n.title}</Text>
              {cfg.showDate && <Text style={st.mute}>{n.date}</Text>}
              <IconBtn name="create-outline" onPress={() => setEd(n)} />
              <IconBtn name="trash-outline" color={C.danger} onPress={() => setNotes(notes.filter((x) => x.id !== n.id))} />
            </View>
            <View style={{ marginTop: 6 }}><Rich text={n.body} size={cfg.noteSize} hl={col} /></View>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
              {NOTE_COLORS.map((c) => (
                <TouchableOpacity key={c} onPress={() => patch(n.id, { color: c })}
                  style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: c, borderWidth: n.color === c ? 2 : 0, borderColor: '#fff' }} />
              ))}
            </View>
          </Card>
        );
      })}
      <AddBtn label="Qoraal cusub" onPress={() => setEd('new')} />
      <NoteEditor note={ed} onSave={save} onClose={() => setEd(null)} />
    </ScrollView>
  );
}

/* ───────────── 5. LIFE CALCULATOR ───────────── */
const KEYS = [['C', '±', '%', '÷'], ['7', '8', '9', '×'], ['4', '5', '6', '−'], ['1', '2', '3', '+'], ['0', '.', '⌫', '=']];
const fmtNum = (n) => (Number.isFinite(n) ? String(parseFloat(n.toFixed(8))) : 'Error');
const run = (a, b, o) => (o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : o === '÷' ? (b === 0 ? NaN : a / b) : b);

function StdCalc() {
  const { acc } = useApp();
  const [d, setD] = useState('0');
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [fresh, setFresh] = useState(true);
  const press = (k) => {
    if (/\d/.test(k)) { setD(fresh || d === '0' ? k : d + k); setFresh(false); }
    else if (k === '.') { if (fresh) { setD('0.'); setFresh(false); } else if (!d.includes('.')) setD(d + '.'); }
    else if (k === 'C') { setD('0'); setPrev(null); setOp(null); setFresh(true); }
    else if (k === '⌫') { if (!fresh) setD(d.length > 1 ? d.slice(0, -1) : '0'); }
    else if (k === '±') setD(d.startsWith('-') ? d.slice(1) : d === '0' ? d : '-' + d);
    else if (k === '%') setD(fmtNum((parseFloat(d) || 0) / 100));
    else if (k === '=') {
      if (op !== null && prev !== null) { setD(fmtNum(run(prev, parseFloat(d) || 0, op))); setPrev(null); setOp(null); setFresh(true); }
    } else {
      const cur = parseFloat(d) || 0;
      if (op !== null && prev !== null && !fresh) { const r = run(prev, cur, op); setPrev(r); setD(fmtNum(r)); }
      else setPrev(cur);
      setOp(k); setFresh(true);
    }
  };
  return (
    <Card style={{ padding: 14 }}>
      <Text style={[st.mute, { textAlign: 'right', height: 18 }]}>{prev !== null && op ? `${fmtNum(prev)} ${op}` : ' '}</Text>
      <Text style={st.display} numberOfLines={1} adjustsFontSizeToFit>{d}</Text>
      {KEYS.map((row, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
          {row.map((k) => {
            const isOp = ['÷', '×', '−', '+', '='].includes(k);
            return (
              <TouchableOpacity key={k} onPress={() => press(k)} style={[st.key, isOp ? { backgroundColor: acc } : { backgroundColor: C.card2 }]}>
                <Text style={[st.keyTxt, isOp && { color: C.bg }]}>{k}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </Card>
  );
}

function BMI() {
  const { acc } = useApp();
  const [w, setW] = useState('');
  const [h, setH] = useState('');
  const wn = parseFloat(w), hn = parseFloat(h) / 100;
  const bmi = wn > 0 && hn > 0 ? wn / (hn * hn) : null;
  const cat = bmi === null ? null : bmi < 18.5 ? ['Culeys yar', '#7FA7FF'] : bmi < 25 ? ['Caadi ah', C.ok] : bmi < 30 ? ['Culeys badan', '#EBC96B'] : ['Buurnaan', C.danger];
  const pos = bmi === null ? 0 : Math.min(Math.max((bmi - 15) / 25, 0), 1) * 100;
  return (
    <Card style={{ padding: 16 }}>
      <Text style={[st.cardTitle, { color: acc }]}>BMI — Caafimaadka</Text>
      <Text style={st.label}>Miisaanka (kg)</Text>
      <TextInput style={st.input} value={w} onChangeText={setW} keyboardType="decimal-pad" placeholder="70" placeholderTextColor={C.mute} />
      <Text style={[st.label, { marginTop: 10 }]}>Dhererka (cm)</Text>
      <TextInput style={st.input} value={h} onChangeText={setH} keyboardType="decimal-pad" placeholder="175" placeholderTextColor={C.mute} />
      {bmi !== null && (
        <View style={{ marginTop: 18, alignItems: 'center' }}>
          <Text style={{ color: cat[1], fontSize: 44, fontWeight: '800', fontFamily: SERIF }}>{bmi.toFixed(1)}</Text>
          <Text style={{ color: cat[1], fontSize: 18, fontWeight: '700' }}>{cat[0]}</Text>
          <View style={st.bar}>
            <View style={{ position: 'absolute', left: `${pos}%`, top: -4, width: 4, height: 18, backgroundColor: C.text, borderRadius: 2 }} />
          </View>
          <Text style={[st.mute, { marginTop: 8 }]}>Caadi: 18.5 – 24.9</Text>
        </View>
      )}
    </Card>
  );
}

function Budget() {
  const { acc } = useApp();
  const [income, setIncome] = useState('');
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [amt, setAmt] = useState('');
  const spent = items.reduce((s, x) => s + x.amt, 0);
  const inc = parseFloat(income) || 0;
  const left = inc - spent;
  const pct = inc > 0 ? Math.min(spent / inc, 1) * 100 : 0;
  const add = () => {
    const a = parseFloat(amt);
    if (!name.trim() || !(a > 0)) return;
    setItems([...items, { id: uid(), name: name.trim(), amt: a }]);
    setName(''); setAmt('');
  };
  return (
    <Card style={{ padding: 16 }}>
      <Text style={[st.cardTitle, { color: acc }]}>Miisaaniyadda Maalinta</Text>
      <Text style={st.label}>Lacagta maanta lagu helay / la qorsheeyay</Text>
      <TextInput style={st.input} value={income} onChangeText={setIncome} keyboardType="decimal-pad" placeholder="50" placeholderTextColor={C.mute} />
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
        <TextInput style={[st.input, { flex: 2 }]} value={name} onChangeText={setName} placeholder="Kharash (tus. gaadiid)" placeholderTextColor={C.mute} />
        <TextInput style={[st.input, { flex: 1 }]} value={amt} onChangeText={setAmt} keyboardType="decimal-pad" placeholder="5" placeholderTextColor={C.mute} />
        <TouchableOpacity style={[st.btn, { backgroundColor: acc, paddingHorizontal: 14 }]} onPress={add}>
          <Ionicons name="add" size={22} color={C.bg} />
        </TouchableOpacity>
      </View>
      {items.map((x) => (
        <View key={x.id} style={st.miniRow}>
          <Text style={{ color: C.text, flex: 1 }}>{x.name}</Text>
          <Text style={{ color: C.danger, fontWeight: '700' }}>−{fmtNum(x.amt)}</Text>
          <IconBtn name="close-circle" color={C.mute} onPress={() => setItems(items.filter((i) => i.id !== x.id))} />
        </View>
      ))}
      <View style={[st.bar, { marginTop: 16, backgroundColor: C.line }]}>
        <View style={{ width: `${pct}%`, height: '100%', backgroundColor: pct > 90 ? C.danger : acc, borderRadius: 7 }} />
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
        <View><Text style={st.mute}>La isticmaalay</Text><Text style={st.big}>{fmtNum(spent)}</Text></View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={st.mute}>Haraaga</Text>
          <Text style={[st.big, { color: left < 0 ? C.danger : C.ok }]}>{fmtNum(left)}</Text>
        </View>
      </View>
    </Card>
  );
}

function CalcScreen() {
  const [tab, setTab] = useState(0);
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <Head title="Xisaabiyaha Nolosha" sub="Xisaab, caafimaad iyo miisaaniyad" />
      <Segment options={['Xisaab', 'BMI', 'Miisaaniyad']} value={tab} onChange={setTab} />
      <View style={{ height: 14 }} />
      {tab === 0 ? <StdCalc /> : tab === 1 ? <BMI /> : <Budget />}
    </ScrollView>
  );
}

/* ───────────── 6. SETTINGS ───────────── */
function Settings() {
  const { acc, cfg, setCfg, resetAll, notifStatus } = useApp();
  const [sure, setSure] = useState(false);
  const set = (k) => (v) => setCfg({ ...cfg, [k]: v });
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
      <Head title="Habaynta" sub="Madhaw app-kaaga" />
      <Card style={{ padding: 16 }}>
        <View style={{ alignItems: 'center', marginBottom: 14 }}><Avatar size={88} /></View>
        <Text style={st.label}>Sawirka profile-ka (URL)</Text>
        <TextInput style={st.input} value={cfg.photo === PROFILE_PHOTO ? '' : cfg.photo} onChangeText={set('photo')} autoCapitalize="none" autoCorrect={false} placeholder={cfg.photo === PROFILE_PHOTO ? 'Sawirkaaga ayaa hadda la isticmaalayaa' : 'https://…/sawirkaaga.jpg'} placeholderTextColor={C.mute} />
        <Text style={[st.mute, { marginTop: 6 }]}>Isticmaal xiriir toos ah oo sawir ah (.jpg / .png). Wuxuu beddelayaa avatar-ka iyo watermark-ka.</Text>
        <View style={{ flexDirection: 'row', gap: 22, marginTop: 10 }}>
          <TouchableOpacity onPress={() => setCfg({ ...cfg, photo: PROFILE_PHOTO })}>
            <Text style={{ color: acc, fontWeight: '700' }}>Sawirkayga hore</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setCfg({ ...cfg, photo: '' })}>
            <Text style={{ color: C.mute, fontWeight: '700' }}>Ka saar sawirka</Text>
          </TouchableOpacity>
        </View>
      </Card>

      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={[st.cardTitle, { color: acc }]}>Midabka Ugu Weyn</Text>
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
          {ACCENTS.map((c) => (
            <TouchableOpacity key={c} onPress={() => setCfg({ ...cfg, accent: c })}
              style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c, borderWidth: cfg.accent === c ? 3 : 0, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
              {cfg.accent === c && <Ionicons name="checkmark" size={22} color={C.bg} />}
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={[st.cardTitle, { color: acc }]}>Cinwaanka & Hadalka</Text>
        <Text style={st.label}>Cinwaanka app-ka</Text>
        <TextInput style={st.input} value={cfg.title} onChangeText={set('title')} placeholderTextColor={C.mute} />
        <Text style={[st.label, { marginTop: 10 }]}>Magaca hoose</Text>
        <TextInput style={st.input} value={cfg.subtitle} onChangeText={set('subtitle')} placeholderTextColor={C.mute} />
        <Text style={[st.label, { marginTop: 10 }]}>Hadalka (motto)</Text>
        <TextInput style={st.input} value={cfg.motto} onChangeText={set('motto')} placeholderTextColor={C.mute} />
      </Card>

      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={[st.cardTitle, { color: acc }]}>Habaynta Qoraallada</Text>
        <Text style={st.label}>Cabbirka qoraalka</Text>
        <Segment options={['Yar', 'Dhexe', 'Weyn']} value={[13, 15, 18].indexOf(cfg.noteSize)} onChange={(i) => setCfg({ ...cfg, noteSize: [13, 15, 18][i] })} />
        <Text style={[st.label, { marginTop: 14 }]}>Qaabka midabka</Text>
        <Segment options={['Xariiq', 'Buuxa']} value={cfg.noteStyle === 'fill' ? 1 : 0} onChange={(i) => setCfg({ ...cfg, noteStyle: i === 1 ? 'fill' : 'bar' })} />
        <Text style={[st.label, { marginTop: 14 }]}>Midabka qoraalka cusub</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          {NOTE_COLORS.map((c) => (
            <TouchableOpacity key={c} onPress={() => setCfg({ ...cfg, noteColor: c })}
              style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: c, borderWidth: cfg.noteColor === c ? 3 : 0, borderColor: '#fff' }} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14 }}>
          <Text style={{ color: C.text, flex: 1 }}>Tus taariikhda qoraalka</Text>
          <Switch value={cfg.showDate} onValueChange={(on) => setCfg({ ...cfg, showDate: on })} trackColor={{ true: acc, false: C.line }} thumbColor="#fff" />
        </View>
      </Card>

      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={[st.cardTitle, { color: acc }]}>Kaydinta & Ogeysiisyada</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: C.text, flex: 1 }}>Ogeysiis salaad (app-ka furan)</Text>
          <Switch value={cfg.prayerAlert} onValueChange={(on) => setCfg({ ...cfg, prayerAlert: on })} trackColor={{ true: acc, false: C.line }} thumbColor="#fff" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 14 }}>
          <Text style={{ color: C.text, flex: 1 }}>Ogeysiis dhab ah (app-ka xiran)</Text>
          <Switch value={cfg.bgNotif} onValueChange={(on) => setCfg({ ...cfg, bgNotif: on })} trackColor={{ true: acc, false: C.line }} thumbColor="#fff" />
        </View>
        <Text style={[st.mute, { marginTop: 6 }]}>{NOTIF_TEXT[notifStatus] || NOTIF_TEXT.checking}</Text>
        <Text style={[st.mute, { marginTop: 12 }]}>Kaydinta xogta: {storeMode}</Text>
        <TouchableOpacity onPress={() => { if (sure) { resetAll(); setSure(false); } else setSure(true); }} style={{ marginTop: 12 }}>
          <Text style={{ color: C.danger, fontWeight: '700' }}>{sure ? 'Taabo mar kale si aad u xaqiijiso' : 'Tirtir xogta oo dhan'}</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );
}

/* ───────────── PRO: motion helpers ───────────── */
function FadeIn({ children }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 320, useNativeDriver: true }).start(); }, []);
  return (
    <Animated.View style={{ flex: 1, opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }}>
      {children}
    </Animated.View>
  );
}

function Tap({ onPress, onLongPress, style, children }) {
  const s = useRef(new Animated.Value(1)).current;
  const to = (x) => Animated.spring(s, { toValue: x, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  return (
    <TouchableOpacity activeOpacity={0.92} onPress={onPress} onLongPress={onLongPress} onPressIn={() => to(0.94)} onPressOut={() => to(1)}>
      <Animated.View style={[style, { transform: [{ scale: s }] }]}>{children}</Animated.View>
    </TouchableOpacity>
  );
}

function Progress({ value, color, height = 10 }) {
  const { acc } = useApp();
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: Math.max(0, Math.min(1, value || 0)), duration: 500, useNativeDriver: false }).start();
  }, [value]);
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: C.line, overflow: 'hidden' }}>
      <Animated.View style={{ height: '100%', borderRadius: height / 2, backgroundColor: color || acc, width: a.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
    </View>
  );
}

// A tab that holds several sub-screens behind a segmented control
function Hub({ opts, views }) {
  const [i, setI] = useState(0);
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 12 }}><Segment options={opts} value={i} onChange={setI} /></View>
      <FadeIn key={i}>{views[i]}</FadeIn>
    </View>
  );
}

/* ───────────── PRO: Alarm ringing overlay ───────────── */
function AlarmRing() {
  const { acc, ring, setRing, snoozeRef } = useApp();
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!ring) return undefined;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.25, duration: 600, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [ring]);
  if (!ring) return null;
  return (
    <Modal visible transparent animationType="fade" onRequestClose={() => setRing(null)}>
      <View style={{ flex: 1, backgroundColor: 'rgba(5,10,30,0.96)', alignItems: 'center', justifyContent: 'center', padding: 30 }}>
        <Animated.View style={{ transform: [{ scale: pulse }] }}>
          <Ionicons name={ring.kind === 'prayer' ? 'moon' : 'alarm'} size={96} color={acc} />
        </Animated.View>
        <Text style={{ color: acc, fontFamily: SERIF, fontSize: 56, fontWeight: '800', marginTop: 18 }}>{fmt12(ring.time)}</Text>
        <Text style={{ color: C.text, fontSize: 20, fontWeight: '700', textAlign: 'center', marginTop: 8 }}>{ring.label}</Text>
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 36, width: '100%' }}>
          <TouchableOpacity style={[st.btn, { flex: 1, backgroundColor: C.card2 }]} onPress={() => { snoozeRef.current = { at: Date.now() + 5 * 60000, item: ring }; setRing(null); }}>
            <Text style={{ color: C.text, fontWeight: '700' }}>Dib u dhig 5 daq</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[st.btn, { flex: 1, backgroundColor: acc }]} onPress={() => setRing(null)}>
            <Text style={{ color: C.bg, fontWeight: '800' }}>Jooji</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

/* ───────────── PRO: Water (Biyaha) ───────────── */
function WaterScreen() {
  const { acc, water, waterN, addGlass, setWater } = useApp();
  const goal = water.goal;
  const pct = waterN / goal;
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Biyaha" sub="Cab biyo ku filan maalin kasta" />
      <Card style={{ padding: 18, alignItems: 'center' }}>
        <Text style={{ color: C.mute }}>Maanta</Text>
        <Text style={{ color: acc, fontFamily: SERIF, fontSize: 52, fontWeight: '800' }}>
          {waterN}<Text style={{ fontSize: 22, color: C.mute }}> / {goal}</Text>
        </Text>
        <Text style={st.mute}>{waterN * 250} ml · {Math.round(Math.min(pct, 1) * 100)}%</Text>
        <View style={{ width: '100%', marginTop: 14 }}><Progress value={pct} color="#6FB7FF" height={14} /></View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, marginTop: 16 }}>
          {Array.from({ length: goal }).map((_, i) => (
            <Ionicons key={i} name={i < waterN ? 'water' : 'water-outline'} size={26} color={i < waterN ? '#6FB7FF' : C.line} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 20, alignItems: 'center' }}>
          <Tap onPress={() => addGlass(-1)} style={[st.roundBtn, { backgroundColor: C.card2 }]}><Ionicons name="remove" size={26} color={C.text} /></Tap>
          <Tap onPress={() => addGlass(1)} style={[st.bigBtn, { backgroundColor: '#6FB7FF' }]}>
            <Ionicons name="water" size={22} color={C.bg} /><Text style={{ color: C.bg, fontWeight: '800', fontSize: 16 }}>  +1 koob (250ml)</Text>
          </Tap>
        </View>
        {waterN >= goal && <Text style={{ color: C.ok, marginTop: 14, fontWeight: '700' }}>✓ Hadafkii maanta waa la gaaray!</Text>}
      </Card>
      <Card style={{ padding: 14, marginTop: 12, flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ color: C.text, flex: 1 }}>Hadafka maalinlaha ah (koob)</Text>
        <IconBtn name="remove-circle-outline" onPress={() => setWater({ ...water, goal: Math.max(1, goal - 1) })} />
        <Text style={{ color: acc, fontWeight: '800', fontSize: 18, width: 30, textAlign: 'center' }}>{goal}</Text>
        <IconBtn name="add-circle-outline" onPress={() => setWater({ ...water, goal: Math.min(16, goal + 1) })} />
      </Card>
    </ScrollView>
  );
}

/* ───────────── PRO: Habits (Caadooyinka) ───────────── */
function HabitsScreen() {
  const { acc, habits, setHabits } = useApp();
  const [ed, setEd] = useState(null);
  const today = todayStr();
  const last7 = Array.from({ length: 7 }, (_, i) => shiftDay(today, i - 6));
  const toggle = (h) => setHabits(habits.map((x) => (x.id !== h.id ? x : { ...x, days: x.days.includes(today) ? x.days.filter((d) => d !== today) : [...x.days, today] })));
  const doneN = habits.filter((h) => h.days.includes(today)).length;
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Caadooyinka" sub="Dhis caadooyin wanaagsan, maalin walba" />
      <Card style={{ padding: 14, marginBottom: 12 }}>
        <Text style={st.mute}>Maanta: {doneN}/{habits.length}</Text>
        <View style={{ marginTop: 8 }}><Progress value={habits.length ? doneN / habits.length : 0} /></View>
      </Card>
      {habits.map((h) => {
        const done = h.days.includes(today);
        return (
          <Card key={h.id} style={{ padding: 14, marginBottom: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity onPress={() => toggle(h)} style={{ marginRight: 12 }}>
                <Ionicons name={done ? 'checkmark-circle' : 'ellipse-outline'} size={30} color={done ? acc : C.mute} />
              </TouchableOpacity>
              <View style={{ flex: 1 }}>
                <Text style={[st.rowTitle, done && { color: acc }]}>{h.name}</Text>
                <Text style={st.mute}>🔥 {streakOf(h.days)} maalmood oo isku xigta</Text>
              </View>
              <IconBtn name="create-outline" onPress={() => setEd(h)} />
              <IconBtn name="trash-outline" color={C.danger} onPress={() => setHabits(habits.filter((x) => x.id !== h.id))} />
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
              {last7.map((d) => {
                const on = h.days.includes(d);
                const [yy, mm, dd] = d.split('-').map(Number);
                return (
                  <View key={d} style={{ alignItems: 'center' }}>
                    <View style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: on ? acc : C.card2, alignItems: 'center', justifyContent: 'center', borderWidth: d === today ? 2 : 0, borderColor: acc }}>
                      {on && <Ionicons name="checkmark" size={16} color={C.bg} />}
                    </View>
                    <Text style={{ color: C.mute, fontSize: 10, marginTop: 3 }}>{DAYS[new Date(yy, mm - 1, dd).getDay()].slice(0, 3)}</Text>
                  </View>
                );
              })}
            </View>
          </Card>
        );
      })}
      <AddBtn label="Ku dar caado cusub" onPress={() => setEd('new')} />
      <Editor
        visible={!!ed}
        title={ed === 'new' ? 'Caado cusub' : 'Wax ka beddel caadada'}
        fields={[{ key: 'name', label: 'Magaca caadada', placeholder: 'Tusaale: Quraan akhri' }]}
        initial={ed && ed !== 'new' ? { name: ed.name } : { name: '' }}
        onSave={(v) => {
          if (!(v.name || '').trim()) return 'Fadlan geli magac.';
          if (ed === 'new') setHabits([...habits, { id: uid(), name: v.name.trim(), days: [] }]);
          else setHabits(habits.map((x) => (x.id === ed.id ? { ...x, name: v.name.trim() } : x)));
          return null;
        }}
        onClose={() => setEd(null)}
      />
    </ScrollView>
  );
}

/* ───────────── PRO: Dhikr counter ───────────── */
const DHIKR = [
  { ar: 'سُبْحَانَ اللّٰه', so: 'SubxaanAllaah', mean: 'Allaah waa nadiif' },
  { ar: 'الْحَمْدُ لِلّٰه', so: 'Alxamdulillaah', mean: 'Mahad Allaah leh' },
  { ar: 'اللّٰهُ أَكْبَر', so: 'Allaahu Akbar', mean: 'Allaah waa weyn' },
  { ar: 'لَا إِلٰهَ إِلَّا اللّٰه', so: 'Laa ilaaha illallaah', mean: 'Ma jiro ilaah xaq ah oo Allaah mooyaane' },
  { ar: 'أَسْتَغْفِرُ اللّٰه', so: 'Astaghfirullaah', mean: 'Allaah ayaan dhaaf weydiisanayaa' },
];

function DhikrScreen() {
  const { acc, dhikr, setDhikr } = useApp();
  const p = DHIKR[dhikr.idx];
  const today = todayStr();
  const totalToday = dhikr.date === today ? dhikr.total : 0;
  const tap = () => {
    const c = dhikr.count + 1;
    Vibration.vibrate(c % dhikr.target === 0 ? 400 : 15);
    setDhikr({ ...dhikr, count: c, date: today, total: totalToday + 1 });
  };
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Dhikr" sub="Tasbiixda maalinlaha ah" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
        {DHIKR.map((d, i) => (
          <TouchableOpacity key={d.so} onPress={() => setDhikr({ ...dhikr, idx: i, count: 0 })}
            style={{ paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, marginRight: 8, backgroundColor: i === dhikr.idx ? acc : C.card, borderWidth: 1, borderColor: C.line }}>
            <Text style={{ color: i === dhikr.idx ? C.bg : C.text, fontWeight: '700' }}>{d.so}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Card style={{ padding: 18, alignItems: 'center' }}>
        <Text style={{ color: acc, fontSize: 38, lineHeight: 56, writingDirection: 'rtl', textAlign: 'center' }}>{p.ar}</Text>
        <Text style={{ color: C.text, fontWeight: '700', marginTop: 4 }}>{p.so}</Text>
        <Text style={[st.mute, { textAlign: 'center' }]}>{p.mean}</Text>
        <Tap onPress={tap} style={{ width: 190, height: 190, borderRadius: 95, borderWidth: 4, borderColor: acc, backgroundColor: C.card2, alignItems: 'center', justifyContent: 'center', marginVertical: 22 }}>
          <Text style={{ color: C.text, fontFamily: SERIF, fontSize: 56, fontWeight: '800' }}>{dhikr.count}</Text>
          <Text style={st.mute}>Taabo</Text>
        </Tap>
        <View style={{ width: '100%' }}><Progress value={(dhikr.count % dhikr.target) / dhikr.target} /></View>
        <Text style={[st.mute, { marginTop: 10 }]}>Wareegyo: {Math.floor(dhikr.count / dhikr.target)} · Hadaf: {dhikr.target} · Maanta: {totalToday}</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, alignItems: 'center' }}>
          {[33, 99, 100].map((t) => (
            <TouchableOpacity key={t} onPress={() => setDhikr({ ...dhikr, target: t })}
              style={{ paddingHorizontal: 18, paddingVertical: 9, borderRadius: 12, backgroundColor: dhikr.target === t ? acc : C.card2 }}>
              <Text style={{ color: dhikr.target === t ? C.bg : C.text, fontWeight: '800' }}>{t}</Text>
            </TouchableOpacity>
          ))}
          <IconBtn name="refresh" color={acc} onPress={() => setDhikr({ ...dhikr, count: 0 })} />
        </View>
      </Card>
    </ScrollView>
  );
}

/* ───────────── PRO: Qur'an wird & khatm ───────────── */
function QuranScreen() {
  const { acc, quran, setQuran } = useApp();
  const today = todayStr();
  const pagesToday = quran.date === today ? quran.pages : 0;
  const add = (n) => {
    const p = Math.max(0, pagesToday + n);
    const d = p - pagesToday;
    setQuran({ ...quran, date: today, pages: p, total: Math.max(0, Math.min(604, quran.total + d)) });
  };
  const left = 604 - quran.total;
  return (
    <ScrollView contentContainerStyle={st.page} showsVerticalScrollIndicator={false}>
      <Head title="Qur'aan" sub="Wirdiga maalinlaha ah iyo khatmada" />
      <Card style={{ padding: 18, alignItems: 'center' }}>
        <Text style={{ color: C.mute }}>Boggaga maanta</Text>
        <Text style={{ color: acc, fontFamily: SERIF, fontSize: 52, fontWeight: '800' }}>
          {pagesToday}<Text style={{ fontSize: 22, color: C.mute }}> / {quran.goal}</Text>
        </Text>
        <View style={{ width: '100%', marginTop: 10 }}><Progress value={pagesToday / quran.goal} /></View>
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 20, alignItems: 'center' }}>
          <Tap onPress={() => add(-1)} style={[st.roundBtn, { backgroundColor: C.card2 }]}><Ionicons name="remove" size={26} color={C.text} /></Tap>
          <Tap onPress={() => add(1)} style={[st.bigBtn, { backgroundColor: acc }]}>
            <Ionicons name="book" size={20} color={C.bg} /><Text style={{ color: C.bg, fontWeight: '800', fontSize: 16 }}>  +1 bog</Text>
          </Tap>
        </View>
      </Card>
      <Card style={{ padding: 14, marginTop: 12, flexDirection: 'row', alignItems: 'center' }}>
        <Text style={{ color: C.text, flex: 1 }}>Hadafka maalinlaha ah (bog)</Text>
        <IconBtn name="remove-circle-outline" onPress={() => setQuran({ ...quran, goal: Math.max(1, quran.goal - 1) })} />
        <Text style={{ color: acc, fontWeight: '800', fontSize: 18, width: 34, textAlign: 'center' }}>{quran.goal}</Text>
        <IconBtn name="add-circle-outline" onPress={() => setQuran({ ...quran, goal: Math.min(60, quran.goal + 1) })} />
      </Card>
      <Card style={{ padding: 16, marginTop: 12 }}>
        <Text style={[st.cardTitle, { color: acc }]}>Khatm</Text>
        <Text style={st.mute}>{quran.total} / 604 bog · ~Juz {Math.floor(quran.total / 20.13)}/30</Text>
        <View style={{ marginTop: 10 }}><Progress value={quran.total / 604} /></View>
        <Text style={[st.mute, { marginTop: 10 }]}>Waxaa kuu hadhay ~{Math.ceil(left / quran.goal)} maalmood, adigoo ku socda {quran.goal} bog maalintii.</Text>
        <TouchableOpacity onPress={() => setQuran({ ...quran, total: 0 })} style={{ marginTop: 10 }}>
          <Text style={{ color: C.mute, fontWeight: '700' }}>Dib u bilow khatm</Text>
        </TouchableOpacity>
      </Card>
    </ScrollView>
  );
}

/* ───────────── APP ROOT ───────────── */
const TABS = [
  { label: 'Hoyga', icon: 'home' },
  { label: 'Salaad', icon: 'moon' },
  { label: 'Nolol', icon: 'leaf' },
  { label: 'Jadwal', icon: 'calendar' },
  { label: 'Xisaab', icon: 'calculator' },
  { label: 'Habayn', icon: 'settings' },
];
const DEF_CFG = {
  title: 'J.F', subtitle: 'Jadwaley Naftaada', motto: 'Nolol nidaamsan, maalin guulaysan',
  accent: ACCENTS[0], photo: DEFAULT_PHOTO, noteSize: 15, noteStyle: 'bar', noteColor: NOTE_COLORS[0], showDate: true, prayerAlert: true, bgNotif: true,
};
const INIT_HABITS = [
  { id: 'h1', name: 'Quraan akhri', days: [] },
  { id: 'h2', name: 'Jimicsi', days: [] },
  { id: 'h3', name: 'Aqri buug', days: [] },
];
const INIT_WATER = { date: '', count: 0, goal: 8 };
const INIT_DHIKR = { idx: 0, count: 0, target: 33, date: '', total: 0 };
const INIT_QURAN = { date: '', pages: 0, goal: 5, total: 0 };

export default function App() {
  const [tab, setTab] = useState(0);
  const [ready, setReady] = useState(false);
  const [cfg, setCfg] = useState(DEF_CFG);
  const [prayers, setPrayers] = useState(INIT_PRAYERS);
  const [alarms, setAlarms] = useState(INIT_ALARMS);
  const [meals, setMeals] = useState(INIT_MEALS);
  const [tasks, setTasks] = useState(INIT_TASKS);
  const [notes, setNotes] = useState(INIT_NOTES);
  const [habits, setHabits] = useState(INIT_HABITS);
  const [water, setWater] = useState(INIT_WATER);
  const [dhikr, setDhikr] = useState(INIT_DHIKR);
  const [quran, setQuran] = useState(INIT_QURAN);
  const [ring, setRing] = useState(null);
  const [notifStatus, setNotifStatus] = useState('checking');
  const fired = useRef({});
  const snoozeRef = useRef(null);

  // Load saved data once
  useEffect(() => {
    store.load().then((d) => {
      if (d) {
        if (d.cfg) setCfg({ ...DEF_CFG, ...d.cfg, photo: d.cfg.photo === undefined || d.cfg.photo === '__default__' ? PROFILE_PHOTO : d.cfg.photo });
        if (d.prayers) setPrayers(d.prayers);
        if (d.alarms) setAlarms(d.alarms);
        if (d.meals) setMeals(d.meals);
        if (d.tasks) setTasks(d.lastDay === todayStr() ? d.tasks : d.tasks.map((t) => ({ ...t, done: false })));
        if (d.notes) setNotes(d.notes);
        if (d.habits) setHabits(d.habits);
        if (d.water) setWater(d.water);
        if (d.dhikr) setDhikr(d.dhikr);
        if (d.quran) setQuran(d.quran);
      }
      setReady(true);
    }).catch(() => setReady(true));
  }, []);

  // Save on every change (debounced)
  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => {
      store.save({ cfg: { ...cfg, photo: cfg.photo === PROFILE_PHOTO ? '__default__' : cfg.photo }, prayers, alarms, meals, tasks, notes, habits, water, dhikr, quran, lastDay: todayStr() });
    }, 400);
    return () => clearTimeout(t);
  }, [ready, cfg, prayers, alarms, meals, tasks, notes, habits, water, dhikr, quran]);

  // Alarm & prayer clock (works while the app is open)
  useEffect(() => {
    const tick = () => {
      if (ring) return;
      const d = new Date();
      const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      const day = todayStr();
      if (snoozeRef.current && Date.now() >= snoozeRef.current.at) { setRing(snoozeRef.current.item); snoozeRef.current = null; return; }
      const hit = alarms.find((a) => a.on && a.time === hm && !fired.current[a.id + day + hm]);
      if (hit) { fired.current[hit.id + day + hm] = true; setRing({ kind: 'alarm', label: hit.label, time: hit.time }); return; }
      if (cfg.prayerAlert) {
        const p = prayers.find((x) => x.time === hm && !fired.current['p' + x.id + day]);
        if (p) { fired.current['p' + p.id + day] = true; setRing({ kind: 'prayer', label: `Waa waqtigii salaadda ${p.name}`, time: p.time }); }
      }
    };
    tick();
    const i = setInterval(tick, 5000);
    return () => clearInterval(i);
  }, [alarms, prayers, cfg.prayerAlert, ring]);

  useEffect(() => {
    if (ring) Vibration.vibrate([0, 600, 400, 600, 400], true); else Vibration.cancel();
  }, [ring]);

  // Schedule real notifications for alarms + prayers
  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => {
      if (!cfg.bgNotif) {
        if (Notif && Platform.OS !== 'web') Notif.cancelAllScheduledNotificationsAsync().catch(() => {});
        setNotifStatus('off');
        return;
      }
      const items = [
        ...alarms.filter((a) => a.on).map((a) => ({ title: '⏰ ' + a.label, body: 'J.F · ' + fmt12(a.time), time: a.time })),
        ...(cfg.prayerAlert ? prayers.map((x) => ({ title: '🌙 Waa waqtigii salaadda ' + x.name, body: 'J.F · ' + fmt12(x.time), time: x.time })) : []),
      ];
      syncNotifications(items).then(setNotifStatus);
    }, 800);
    return () => clearTimeout(t);
  }, [ready, alarms, prayers, cfg.bgNotif, cfg.prayerAlert]);

  const today = todayStr();
  const waterN = water.date === today ? water.count : 0;
  const addGlass = (n) => setWater((w) => ({ ...w, date: today, count: Math.max(0, (w.date === today ? w.count : 0) + n) }));
  const habitDone = (h) => h.days.includes(today);
  const resetAll = () => {
    setCfg(DEF_CFG); setPrayers(INIT_PRAYERS); setAlarms(INIT_ALARMS); setMeals(INIT_MEALS); setTasks(INIT_TASKS);
    setNotes(INIT_NOTES); setHabits(INIT_HABITS); setWater(INIT_WATER); setDhikr(INIT_DHIKR); setQuran(INIT_QURAN);
    store.clear();
  };
  const acc = cfg.accent;
  const ctx = {
    acc, cfg, setCfg, prayers, setPrayers, alarms, setAlarms, meals, setMeals, tasks, setTasks, notes, setNotes,
    habits, setHabits, water, setWater, waterN, addGlass, habitDone, dhikr, setDhikr, quran, setQuran,
    ring, setRing, snoozeRef, resetAll, notifStatus,
  };

  if (!ready) {
    return (
      <View style={[st.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <Text style={{ color: '#D4AF37', fontFamily: SERIF, fontSize: 54, fontWeight: '900', letterSpacing: 3 }}>J.F</Text>
      </View>
    );
  }

  const screens = [
    <Home go={setTab} />,
    <Hub opts={['Salaad', 'Dhikr', "Qur'an"]} views={[<Prayers />, <DhikrScreen />, <QuranScreen />]} />,
    <Hub opts={['Cunto', 'Biyo', 'Caado']} views={[<Meals />, <WaterScreen />, <HabitsScreen />]} />,
    <Hub opts={['Jadwal', 'Qoraal']} views={[<Schedule />, <NotesScreen />]} />,
    <CalcScreen />,
    <Settings />,
  ];

  return (
    <Ctx.Provider value={ctx}>
      <View style={st.root}>
        <StatusBar barStyle="light-content" backgroundColor={C.bg} />
        <View style={{ flex: 1 }}><FadeIn key={tab}>{screens[tab]}</FadeIn></View>
        <View style={st.tabBar}>
          {TABS.map((t, i) => {
            const on = tab === i;
            return (
              <TouchableOpacity key={t.label} style={st.tab} onPress={() => setTab(i)}>
                <View style={[st.tabPill, on && { backgroundColor: acc + '26' }]}>
                  <Ionicons name={on ? t.icon : t.icon + '-outline'} size={22} color={on ? acc : C.mute} />
                </View>
                <Text style={[st.tabTxt, on && { color: acc, fontWeight: '800' }]}>{t.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <AlarmRing />
      </View>
    </Ctx.Provider>
  );
}

/* ───────────── Styles ───────────── */
const st = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44 },
  page: { padding: 16, paddingBottom: 30 },
  h1: { fontFamily: SERIF, fontSize: 30, fontWeight: '800', letterSpacing: 0.5 },
  mute: { color: C.mute, fontSize: 13 },
  section: { color: C.text, fontSize: 16, fontWeight: '700', marginBottom: 10 },
  label: { color: C.mute, fontSize: 12, marginBottom: 6 },
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, overflow: 'hidden' },
  cardTitle: { fontFamily: SERIF, fontSize: 19, fontWeight: '700', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 14, marginBottom: 10 },
  rowTitle: { color: C.text, fontSize: 16, fontWeight: '700' },
  time: { fontSize: 15, fontWeight: '800', fontVariant: ['tabular-nums'] },
  input: { backgroundColor: C.bg, borderColor: C.line, borderWidth: 1, borderRadius: 12, color: C.text, paddingHorizontal: 12, paddingVertical: 10, fontSize: 15 },
  btn: { borderRadius: 12, paddingVertical: 13, alignItems: 'center', justifyContent: 'center' },
  addBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 13, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', marginTop: 4 },
  addTxt: { fontWeight: '700', fontSize: 15 },
  modalWrap: { flex: 1, backgroundColor: 'rgba(3,7,20,0.75)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: C.card, borderTopLeftRadius: 26, borderTopRightRadius: 26, borderTopWidth: 2, padding: 20, paddingBottom: 30 },
  sheetTitle: { fontFamily: SERIF, fontSize: 22, fontWeight: '800', marginBottom: 14 },
  seg: { flexDirection: 'row', backgroundColor: C.card, borderRadius: 14, padding: 4, borderWidth: 1, borderColor: C.line },
  segBtn: { flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center' },
  segTxt: { color: C.mute, fontWeight: '700', fontSize: 13 },
  hero: { height: 170, justifyContent: 'flex-end', padding: 16, backgroundColor: C.card2 },
  heroGreet: { fontFamily: SERIF, fontSize: 24, fontWeight: '800' },
  heroDate: { color: C.text, fontSize: 13, marginTop: 2 },
  brandRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: -48 },
  brandTitle: { fontFamily: SERIF, fontSize: 46, fontWeight: '900', letterSpacing: 2, lineHeight: 50 },
  brandSub: { color: C.text, fontSize: 15, letterSpacing: 1.2 },
  motto: { color: C.mute, fontStyle: 'italic', paddingHorizontal: 16, marginTop: 8, marginBottom: 14 },
  sumGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
  sum: { width: '48%', flexGrow: 1, backgroundColor: 'rgba(10,17,40,0.7)', borderRadius: 14, padding: 12, borderWidth: 1, borderColor: C.line },
  sumLabel: { color: C.mute, fontSize: 11, marginTop: 6 },
  sumVal: { color: C.text, fontSize: 14, fontWeight: '700', marginTop: 2 },
  miniRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.line },
  miniTime: { width: 80, fontWeight: '700', fontSize: 13 },
  display: { color: C.text, fontFamily: SERIF, fontSize: 54, fontWeight: '700', textAlign: 'right' },
  key: { flex: 1, height: 58, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  keyTxt: { color: C.text, fontSize: 22, fontWeight: '700' },
  bar: { width: '100%', height: 14, borderRadius: 7, marginTop: 14, backgroundColor: C.line, overflow: 'visible' },
  big: { color: C.text, fontSize: 24, fontWeight: '800', fontFamily: SERIF },
  tabBar: { flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.line, paddingBottom: Platform.OS === 'ios' ? 22 : 8, paddingTop: 6 },
  tab: { flex: 1, alignItems: 'center' },
  tabPill: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 14 },
  tabTxt: { color: C.mute, fontSize: 10, marginTop: 2 },
  roundBtn: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' },
  bigBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 15, paddingHorizontal: 22, borderRadius: 28 },
});
