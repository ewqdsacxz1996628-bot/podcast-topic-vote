import React, { useState, useEffect, useMemo, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';
import {
  Compass,
  FolderOpen,
  Vote,
  ThumbsUp,
  Plus,
  Trash2,
  Edit3,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  X,
  Info,
  MessageSquare,
  Settings,
  LayoutGrid,
  User,
  ArrowRight,
  LogOut,
  Lock,
  Clock,
  Layers,
  Users,
  Heart,
  Sparkles,
  Shield,
  MessageCircle,
  Plane,
  Gift,
  Utensils,
  Briefcase,
  Music,
  BookOpen,
  Film,
  Coffee,
  Home,
  Sun,
  Star,
  Mic,
  Trophy
} from 'lucide-react';

// Firebase 雲端即時同步設定
const firebaseConfig = {
  apiKey: "AIzaSyAv2Ith1uPvRmBF2Gvxj4ITF7aiFyS-NgE",
  authDomain: "podcast-topic-voting.firebaseapp.com",
  projectId: "podcast-topic-voting",
  storageBucket: "podcast-topic-voting.firebasestorage.app",
  messagingSenderId: "483028799908",
  appId: "1:483028799908:web:5ad0402893be3fcc9ab131",
  measurementId: "G-SXZMM77V6E"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const FIRESTORE_DOC_REF = doc(db, 'podcast_vote', 'main_event');

// 全新儲存鍵值（避免與舊版預約資料衝突）
const STORAGE_KEY = 'topic_vote_system_v3';
const LEGACY_STORAGE_KEYS = ['topic_vote_system_v2', 'topic_vote_system_v1'];
const USER_NAME_KEY = 'topic_vote_user_name_v1';

// 預設三層範例資料：大方向 -> 主題 -> 小主題
const DEFAULT_DATA = {
  "eventTitle": "Podcast 錄音主題投票",
  "eventDescription": "歡迎一起決定下一季的主題方向！本次投票分為兩個大方向，每個方向下有多個主題，請針對您最感興趣的「小主題」進行投票。投票完成後若想調整想法，隨時可以點擊取消投票並重新選擇。",
  "maxVotesPerUser": null,
  "isLocked": false,
  "deadline": "",
  "directions": [
    {
      "id": "dir-1",
      "title": "透早晨播",
      "description": "",
      "topics": [
        {
          "id": "topic-1",
          "title": "旅遊",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1",
              "title": "出國遇到的亂象",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-2",
              "title": "看錯價錢當了盤子",
              "description": "",
              "votes": []
            }
          ]
        },
        {
          "id": "topic-1797693314915-0m43j",
          "title": "節日",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1797693321290-qodrm",
              "title": "過年又要遇到過度關心的親戚",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693327567-20kld",
              "title": "每個情人節都要過是好情人還是好煩人",
              "description": "",
              "votes": []
            }
          ]
        },
        {
          "id": "topic-1797693337070-1ue31",
          "title": "關係方面",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1797693347533-fh8x4",
              "title": "談戀愛會不會見光死",
              "description": "近期看到一些網紅情侶分手",
              "votes": []
            }
          ]
        },
        {
          "id": "topic-1797693356038-pj58y",
          "title": "趣味",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1797693373486-44yqv",
              "title": "大家很少知道的冷知識",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693380003-50441",
              "title": "台灣2026大事件統整",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693384727-g45mz",
              "title": "心理測驗",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693390803-ki84x",
              "title": "同志圈有很多特別的專有名詞",
              "description": "",
              "votes": []
            }
          ]
        }
      ]
    },
    {
      "id": "dir-2",
      "title": "廢寢want訴",
      "description": "",
      "topics": [
        {
          "id": "topic-1797693416213-eui63",
          "title": "關係方面",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1797693420631-34gnp",
              "title": "出遊能怎麼避免吵架",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693427787-mrwe9",
              "title": "冷暴力不能解決問題，只會讓愛你的人離開",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693432895-91sei",
              "title": "情緒穩定的伴侶很重要",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693436990-ngwgm",
              "title": "遇到不善表達的另一半該怎麼辦",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693442683-x8ypl",
              "title": "爸媽難溝通，講了很多次都不聽勸",
              "description": "",
              "votes": []
            }
          ]
        },
        {
          "id": "topic-1797693453784-a44vq",
          "title": "自我相關",
          "description": "",
          "subtopics": [
            {
              "id": "sub-1797693459025-i5sd6",
              "title": "要怎麼樣能變得有自信",
              "description": "",
              "votes": []
            },
            {
              "id": "sub-1797693463023-xce74",
              "title": "不配得感可以怎麼調整",
              "description": "",
              "votes": []
            }
          ]
        }
      ]
    }
  ]
};

// 產生簡易唯一 ID
const generateId = (prefix = 'id') =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

// 依第二層主題標題自動配對適合的圖示（取代原本的資料夾 icon）
const getTopicIcon = (title) => {
  const t = String(title || '').toLowerCase();
  if (t.includes('關係')) {
    return Users;
  }
  if (t.includes('自我')) {
    return User;
  }
  if (t.includes('情緒') || t.includes('壓力') || t.includes('焦慮') || t.includes('舒緩')) {
    return Heart;
  }
  if (t.includes('節奏') || t.includes('能量') || t.includes('習慣') || t.includes('生活')) {
    return Sparkles;
  }
  if (t.includes('界線') || t.includes('拒絕') || t.includes('保護')) {
    return Shield;
  }
  if (t.includes('溝通') || t.includes('傾聽') || t.includes('對話') || t.includes('聊天')) {
    return MessageCircle;
  }
  if (t.includes('旅') || t.includes('出國') || t.includes('景點') || t.includes('飛行')) {
    return Plane;
  }
  if (t.includes('節日') || t.includes('過年') || t.includes('聖誕') || t.includes('慶祝') || t.includes('禮物')) {
    return Gift;
  }
  if (t.includes('美食') || t.includes('吃') || t.includes('餐廳') || t.includes('料理')) {
    return Utensils;
  }
  if (t.includes('工作') || t.includes('職場') || t.includes('職涯')) {
    return Briefcase;
  }
  if (t.includes('音樂') || t.includes('歌')) {
    return Music;
  }
  if (t.includes('書') || t.includes('閱讀') || t.includes('學習')) {
    return BookOpen;
  }
  if (t.includes('電影') || t.includes('影劇') || t.includes('追劇')) {
    return Film;
  }
  if (t.includes('咖啡') || t.includes('下午茶')) {
    return Coffee;
  }
  if (t.includes('家庭') || t.includes('家人') || t.includes('居家')) {
    return Home;
  }
  if (t.includes('健康') || t.includes('運動') || t.includes('早晨')) {
    return Sun;
  }
  if (t.includes('podcast') || t.includes('錄音') || t.includes('聲音')) {
    return Mic;
  }
  return Star;
};

// 依姓名穩定對應的莫蘭迪／焦糖奶茶暖色系標籤調色盤
const PARTICIPANT_TAG_PALETTES = [
  'bg-[#F7EFE6] border-[#E6D3BF] text-[#6B4E3B]', // 燕麥焦糖
  'bg-[#F4EAE6] border-[#E3CDC4] text-[#7A4B3E]', // 肉桂拿鐵
  'bg-[#EEF2EC] border-[#D3DDD0] text-[#465943]', // 鼠尾草綠
  'bg-[#EEF0F4] border-[#D3D9E4] text-[#465266]', // 莫蘭迪藍灰
  'bg-[#F6ECEF] border-[#E6CFD6] text-[#754856]', // 煙燻玫瑰
  'bg-[#F7F2E2] border-[#E6DBB8] text-[#6E5C2E]', // 蜂蜜奶油
  'bg-[#F0ECF4] border-[#D8CFE2] text-[#574966]', // 芋香奶茶
  'bg-[#EBF3F2] border-[#CEE0DD] text-[#3F5E5A]', // 霧灰青瓷
  'bg-[#F9EDE4] border-[#EAD0BE] text-[#804E2E]', // 烘焙杏仁
  'bg-[#F2EFEA] border-[#DCD5CA] text-[#595044]'  // 暖石米灰
];

const getParticipantTagStyle = (name) => {
  const safeName = String(name || '');
  let hash = 0;
  for (let i = 0; i < safeName.length; i += 1) {
    hash = safeName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % PARTICIPANT_TAG_PALETTES.length;
  return PARTICIPANT_TAG_PALETTES[index];
};

// 取得目前時間字串
const getNowString = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${y}/${m}/${d} ${hh}:${mm}`;
};

export default function App() {
  // 核心資料狀態（從 localStorage 初始化，並自動相容舊版鍵值以保留您先前的文字修改）
  const [data, setData] = useState(() => {
    try {
      const keysToCheck = [STORAGE_KEY, ...LEGACY_STORAGE_KEYS];
      for (const key of keysToCheck) {
        const saved = localStorage.getItem(key);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && Array.isArray(parsed.directions)) {
            return {
              ...parsed,
              eventTitle: parsed.eventTitle || 'Podcast 錄音主題投票'
            };
          }
        }
      }
    } catch (error) {
      console.error('讀取 localStorage 失敗:', error);
    }
    return DEFAULT_DATA;
  });

  // 標記是否為遠端同步更新，避免重複寫回 Firestore 造成迴圈
  const isRemoteUpdateRef = useRef(false);
  const [cloudStatus, setCloudStatus] = useState('connecting'); // 'connecting' | 'synced' | 'error'

  // 介面切換狀態
  const [activeTab, setActiveTab] = useState('front'); // 'front' | 'admin'

  // 參與者目前暱稱狀態（從 localStorage 初始化）
  const [userName, setUserName] = useState(() => {
    try {
      return localStorage.getItem(USER_NAME_KEY) || '';
    } catch (error) {
      return '';
    }
  });
  const [welcomeNameInput, setWelcomeNameInput] = useState('');
  const [welcomeError, setWelcomeError] = useState('');

  // 管理員活動基本設定表單
  const [eventForm, setEventForm] = useState({
    eventTitle: data.eventTitle || '',
    eventDescription: data.eventDescription || '',
    limitEnabled: Boolean(data.maxVotesPerUser && data.maxVotesPerUser > 0),
    maxVotesPerUser: data.maxVotesPerUser || 3,
    isLocked: Boolean(data.isLocked),
    deadlineEnabled: Boolean(data.deadline),
    deadline: data.deadline || ''
  });

  // 彈窗狀態：大方向、主題、小主題、確認對話框
  const [directionModal, setDirectionModal] = useState({
    open: false,
    editingId: null,
    title: '',
    description: '',
    error: ''
  });
  const [topicModal, setTopicModal] = useState({
    open: false,
    directionId: null,
    editingId: null,
    title: '',
    description: '',
    error: '',
    fromFront: false
  });
  const [subtopicModal, setSubtopicModal] = useState({
    open: false,
    directionId: null,
    topicId: null,
    editingId: null,
    title: '',
    description: '',
    error: '',
    fromFront: false
  });
  const [confirmDialog, setConfirmDialog] = useState(null);

  // Toast 通知訊息
  const [toast, setToast] = useState(null);

  // 資料變動時自動寫入 localStorage 並同步至 Firebase Firestore
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('寫入 localStorage 失敗:', error);
    }

    if (isRemoteUpdateRef.current) {
      isRemoteUpdateRef.current = false;
      return;
    }

    setDoc(FIRESTORE_DOC_REF, data)
      .then(() => setCloudStatus('synced'))
      .catch((err) => {
        console.error('寫入 Firebase Firestore 失敗:', err);
        setCloudStatus('error');
      });
  }, [data]);

  // 監聽 Firebase Firestore 即時更新
  useEffect(() => {
    const unsubscribe = onSnapshot(
      FIRESTORE_DOC_REF,
      (snapshot) => {
        if (snapshot.exists()) {
          const remoteData = snapshot.data();
          if (remoteData && Array.isArray(remoteData.directions)) {
            isRemoteUpdateRef.current = true;
            setData(remoteData);
            setCloudStatus('synced');
          }
        } else {
          // 第一次使用：將目前資料初始化寫入 Firestore
          setDoc(FIRESTORE_DOC_REF, data)
            .then(() => setCloudStatus('synced'))
            .catch((err) => {
              console.error('初始化 Firebase Firestore 失敗:', err);
              setCloudStatus('error');
            });
        }
      },
      (err) => {
        console.error('監聽 Firebase Firestore 失敗:', err);
        setCloudStatus('error');
      }
    );
    return () => unsubscribe();
  }, []);

  // 手動立即儲存所有設定與文字到 localStorage 與雲端
  const handleManualSave = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setDoc(FIRESTORE_DOC_REF, data)
        .then(() => {
          setCloudStatus('synced');
          showToast('已手動儲存並同步至雲端！');
        })
        .catch((err) => {
          console.error('雲端儲存失敗:', err);
          setCloudStatus('error');
          showToast('已存於本機，但雲端同步失敗（請確認 Firestore 規則）', 'error');
        });
    } catch (error) {
      console.error('手動儲存失敗:', error);
      showToast('儲存失敗，請確認瀏覽器是否允許 localStorage', 'error');
    }
  };

  // 同步活動資訊表單
  useEffect(() => {
    setEventForm({
      eventTitle: data.eventTitle,
      eventDescription: data.eventDescription,
      limitEnabled: Boolean(data.maxVotesPerUser && data.maxVotesPerUser > 0),
      maxVotesPerUser: data.maxVotesPerUser || 3,
      isLocked: Boolean(data.isLocked),
      deadlineEnabled: Boolean(data.deadline),
      deadline: data.deadline || ''
    });
  }, [data.eventTitle, data.eventDescription, data.maxVotesPerUser, data.isLocked, data.deadline]);

  // 顯示 Toast 提示
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  };

  // 參與者輸入暱稱進入前台
  const handleEnterWithNickname = (e) => {
    e.preventDefault();
    const trimmed = welcomeNameInput.trim();
    if (!trimmed) {
      setWelcomeError('請輸入您的姓名或暱稱才能繼續');
      return;
    }
    setUserName(trimmed);
    setWelcomeError('');
    try {
      localStorage.setItem(USER_NAME_KEY, trimmed);
    } catch (error) {
      console.error('儲存暱稱失敗:', error);
    }
    showToast(`你好，${trimmed}！歡迎參與主題投票`);
  };

  // 更換暱稱（回到歡迎頁）
  const handleChangeNickname = () => {
    setWelcomeNameInput(userName);
    setWelcomeError('');
    setUserName('');
    try {
      localStorage.removeItem(USER_NAME_KEY);
    } catch (error) {
      console.error('移除暱稱失敗:', error);
    }
    setActiveTab('front');
  };

  // 統計摘要：總小主題數、總票數、目前使用者已投票數
  const stats = useMemo(() => {
    let totalTopics = 0;
    let totalSubtopics = 0;
    let totalVotes = 0;
    let maxSubtopicVotes = 0;
    let myVotedCount = 0;
    const trimmedUser = userName.trim();

    data.directions.forEach((dir) => {
      totalTopics += dir.topics.length;
      dir.topics.forEach((topic) => {
        totalSubtopics += topic.subtopics.length;
        topic.subtopics.forEach((sub) => {
          const count = sub.votes.length;
          totalVotes += count;
          if (count > maxSubtopicVotes) maxSubtopicVotes = count;
          if (trimmedUser && sub.votes.some((v) => v.name.trim() === trimmedUser)) {
            myVotedCount += 1;
          }
        });
      });
    });

    return {
      totalDirections: data.directions.length,
      totalTopics,
      totalSubtopics,
      totalVotes,
      maxSubtopicVotes,
      myVotedCount
    };
  }, [data.directions, userName]);

  const maxVotesPerUser =
    data.maxVotesPerUser && data.maxVotesPerUser > 0 ? Number(data.maxVotesPerUser) : null;
  const hasReachedUserLimit =
    maxVotesPerUser !== null && stats.myVotedCount >= maxVotesPerUser;

  // 判斷目前是否已鎖定編輯或超過截止投票時間
  const isDeadlinePassed = useMemo(() => {
    if (!data.deadline) return false;
    const deadlineTime = new Date(data.deadline).getTime();
    if (Number.isNaN(deadlineTime)) return false;
    return Date.now() >= deadlineTime;
  }, [data.deadline]);

  const isVotingClosed = Boolean(data.isLocked) || isDeadlinePassed;

  // 格式化截止時間顯示
  const formattedDeadline = useMemo(() => {
    if (!data.deadline) return '';
    return data.deadline.replace('T', ' ').replace(/-/g, '/');
  }, [data.deadline]);

  // 固定只取前兩個大方向呈現
  const displayedDirections = useMemo(() => {
    return data.directions.slice(0, 2);
  }, [data.directions]);

  // 直接投票（不需確認彈窗）
  const handleDirectVote = (direction, topic, subtopic) => {
    const trimmedName = userName.trim();
    if (!trimmedName) return;
    if (isVotingClosed) {
      showToast('目前已截止投票或鎖定編輯', 'error');
      return;
    }
    if (hasReachedUserLimit) {
      showToast(`每人最多只能投 ${maxVotesPerUser} 票，您已達上限`, 'error');
      return;
    }

    setData((prev) => ({
      ...prev,
      directions: prev.directions.map((dir) => {
        if (dir.id !== direction.id) return dir;
        return {
          ...dir,
          topics: dir.topics.map((t) => {
            if (t.id !== topic.id) return t;
            return {
              ...t,
              subtopics: t.subtopics.map((sub) => {
                if (sub.id !== subtopic.id) return sub;
                // 避免重複投票
                if (sub.votes.some((v) => v.name.trim() === trimmedName)) return sub;
                return {
                  ...sub,
                  votes: [
                    ...sub.votes,
                    {
                      id: generateId('v'),
                      name: trimmedName,
                      note: '',
                      createdAt: getNowString()
                    }
                  ]
                };
              })
            };
          })
        };
      })
    }));

    showToast(`已成功投給「${subtopic.title}」！`);
  };

  // 取消／移除投票（前台取消自己或他人、後台移除）
  const requestRemoveVote = (directionId, topicId, subtopicId, subtopicTitle, vote) => {
    if (activeTab === 'front' && isVotingClosed) {
      showToast('目前已截止投票或鎖定編輯，無法取消投票', 'error');
      return;
    }
    setConfirmDialog({
      title: '確認取消投票？',
      description: `確定要移除「${vote.name}」對「${subtopicTitle}」的投票嗎？`,
      confirmLabel: '確定移除',
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          directions: prev.directions.map((dir) => {
            if (dir.id !== directionId) return dir;
            return {
              ...dir,
              topics: dir.topics.map((topic) => {
                if (topic.id !== topicId) return topic;
                return {
                  ...topic,
                  subtopics: topic.subtopics.map((sub) => {
                    if (sub.id !== subtopicId) return sub;
                    return {
                      ...sub,
                      votes: sub.votes.filter((v) => v.id !== vote.id)
                    };
                  })
                };
              })
            };
          })
        }));
        setConfirmDialog(null);
        showToast(`已移除「${vote.name}」的投票。`);
      }
    });
  };

  // 後台：儲存活動基本設定
  const handleSaveEventInfo = (e) => {
    e.preventDefault();
    if (!eventForm.eventTitle.trim()) {
      showToast('活動標題不可為空', 'error');
      return;
    }
    let parsedLimit = null;
    if (eventForm.limitEnabled) {
      const num = Number(eventForm.maxVotesPerUser);
      if (!Number.isInteger(num) || num < 1) {
        showToast('每人投票上限請輸入至少 1 的整數', 'error');
        return;
      }
      parsedLimit = num;
    }
    let parsedDeadline = '';
    if (eventForm.deadlineEnabled) {
      if (!eventForm.deadline) {
        showToast('請選擇截止投票日期與時間', 'error');
        return;
      }
      parsedDeadline = eventForm.deadline;
    }
    setData((prev) => ({
      ...prev,
      eventTitle: eventForm.eventTitle.trim(),
      eventDescription: eventForm.eventDescription.trim(),
      maxVotesPerUser: parsedLimit,
      isLocked: Boolean(eventForm.isLocked),
      deadline: parsedDeadline
    }));
    showToast('已更新活動基本設定！');
  };

  // ===== 後台：大方向 CRUD =====
  const openCreateDirectionModal = () => {
    setDirectionModal({ open: true, editingId: null, title: '', description: '', error: '' });
  };

  const openEditDirectionModal = (dir) => {
    setDirectionModal({
      open: true,
      editingId: dir.id,
      title: dir.title,
      description: dir.description || '',
      error: ''
    });
  };

  const handleSaveDirection = (e) => {
    e.preventDefault();
    const title = directionModal.title.trim();
    if (!title) {
      setDirectionModal((prev) => ({ ...prev, error: '請輸入大方向名稱' }));
      return;
    }
    if (directionModal.editingId) {
      setData((prev) => ({
        ...prev,
        directions: prev.directions.map((dir) =>
          dir.id === directionModal.editingId
            ? { ...dir, title, description: directionModal.description.trim() }
            : dir
        )
      }));
      showToast('已更新大方向！');
    } else {
      setData((prev) => ({
        ...prev,
        directions: [
          ...prev.directions,
          {
            id: generateId('dir'),
            title,
            description: directionModal.description.trim(),
            topics: []
          }
        ]
      }));
      showToast('已新增大方向！');
    }
    setDirectionModal({ open: false, editingId: null, title: '', description: '', error: '' });
  };

  const requestDeleteDirection = (dir) => {
    const topicCount = dir.topics.length;
    setConfirmDialog({
      title: '確認刪除此大方向？',
      description: `確定要刪除「${dir.title}」嗎？此操作將一併移除底下的 ${topicCount} 個主題與所有小主題及投票紀錄。`,
      confirmLabel: '確定刪除',
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          directions: prev.directions.filter((d) => d.id !== dir.id)
        }));
        setConfirmDialog(null);
        showToast('已刪除該大方向。');
      }
    });
  };

  // ===== 後台／前台：主題 CRUD =====
  const openCreateTopicModal = (directionId, fromFront = false) => {
    if (fromFront && isVotingClosed) {
      showToast('目前已截止投票或鎖定編輯，無法新增主題', 'error');
      return;
    }
    setTopicModal({
      open: true,
      directionId,
      editingId: null,
      title: '',
      description: '',
      error: '',
      fromFront
    });
  };

  const openEditTopicModal = (directionId, topic, fromFront = false) => {
    if (fromFront) {
      if (isVotingClosed) {
        showToast('目前已截止投票或鎖定編輯，無法修改主題', 'error');
        return;
      }
      if (!topic.createdBy || topic.createdBy.trim() !== userName.trim()) {
        showToast('預設主題或他人新增的主題無法修改', 'error');
        return;
      }
    }
    setTopicModal({
      open: true,
      directionId,
      editingId: topic.id,
      title: topic.title,
      description: topic.description || '',
      error: '',
      fromFront
    });
  };

  const handleSaveTopic = (e) => {
    e.preventDefault();
    const title = topicModal.title.trim();
    if (!title) {
      setTopicModal((prev) => ({ ...prev, error: '請輸入主題名稱' }));
      return;
    }
    setData((prev) => ({
      ...prev,
      directions: prev.directions.map((dir) => {
        if (dir.id !== topicModal.directionId) return dir;
        if (topicModal.editingId) {
          return {
            ...dir,
            topics: dir.topics.map((t) =>
              t.id === topicModal.editingId
                ? { ...t, title, description: topicModal.description.trim() }
                : t
            )
          };
        }
        return {
          ...dir,
          topics: [
            ...dir.topics,
            {
              id: generateId('topic'),
              title,
              description: topicModal.description.trim(),
              subtopics: [],
              ...(topicModal.fromFront && userName.trim()
                ? { createdBy: userName.trim() }
                : {})
            }
          ]
        };
      })
    }));
    showToast(topicModal.editingId ? '已更新主題！' : '已新增主題！');
    setTopicModal({
      open: false,
      directionId: null,
      editingId: null,
      title: '',
      description: '',
      error: '',
      fromFront: false
    });
  };

  const requestDeleteTopic = (directionId, topic, fromFront = false) => {
    if (fromFront) {
      if (isVotingClosed) {
        showToast('目前已截止投票或鎖定編輯，無法刪除主題', 'error');
        return;
      }
      if (!topic.createdBy || topic.createdBy.trim() !== userName.trim()) {
        showToast('預設主題或他人新增的主題無法刪除', 'error');
        return;
      }
    }
    const subCount = topic.subtopics.length;
    setConfirmDialog({
      title: '確認刪除此主題？',
      description: `確定要刪除「${topic.title}」嗎？此操作將一併移除底下的 ${subCount} 個小主題與所有投票紀錄。`,
      confirmLabel: '確定刪除',
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          directions: prev.directions.map((dir) =>
            dir.id === directionId
              ? { ...dir, topics: dir.topics.filter((t) => t.id !== topic.id) }
              : dir
          )
        }));
        setConfirmDialog(null);
        showToast('已刪除該主題。');
      }
    });
  };

  // ===== 後台／前台：小主題 CRUD =====
  const openCreateSubtopicModal = (directionId, topicId, fromFront = false) => {
    if (fromFront && isVotingClosed) {
      showToast('目前已截止投票或鎖定編輯，無法新增選項', 'error');
      return;
    }
    setSubtopicModal({
      open: true,
      directionId,
      topicId,
      editingId: null,
      title: '',
      description: '',
      error: '',
      fromFront
    });
  };

  const openEditSubtopicModal = (directionId, topicId, sub, fromFront = false) => {
    if (fromFront) {
      if (isVotingClosed) {
        showToast('目前已截止投票或鎖定編輯，無法修改選項', 'error');
        return;
      }
      if (!sub.createdBy || sub.createdBy.trim() !== userName.trim()) {
        showToast('預設選項或他人新增的選項無法修改', 'error');
        return;
      }
    }
    setSubtopicModal({
      open: true,
      directionId,
      topicId,
      editingId: sub.id,
      title: sub.title,
      description: sub.description || '',
      error: '',
      fromFront
    });
  };

  const handleSaveSubtopic = (e) => {
    e.preventDefault();
    const title = subtopicModal.title.trim();
    if (!title) {
      setSubtopicModal((prev) => ({ ...prev, error: '請輸入小主題名稱' }));
      return;
    }
    setData((prev) => ({
      ...prev,
      directions: prev.directions.map((dir) => {
        if (dir.id !== subtopicModal.directionId) return dir;
        return {
          ...dir,
          topics: dir.topics.map((topic) => {
            if (topic.id !== subtopicModal.topicId) return topic;
            if (subtopicModal.editingId) {
              return {
                ...topic,
                subtopics: topic.subtopics.map((sub) =>
                  sub.id === subtopicModal.editingId
                    ? { ...sub, title, description: subtopicModal.description.trim() }
                    : sub
                )
              };
            }
            return {
              ...topic,
              subtopics: [
                ...topic.subtopics,
                {
                  id: generateId('sub'),
                  title,
                  description: subtopicModal.description.trim(),
                  votes: [],
                  ...(subtopicModal.fromFront && userName.trim()
                    ? { createdBy: userName.trim() }
                    : {})
                }
              ]
            };
          })
        };
      })
    }));
    showToast(subtopicModal.editingId ? '已更新小主題！' : '已新增小主題！');
    setSubtopicModal({
      open: false,
      directionId: null,
      topicId: null,
      editingId: null,
      title: '',
      description: '',
      error: '',
      fromFront: false
    });
  };

  const requestDeleteSubtopic = (directionId, topicId, sub, fromFront = false) => {
    if (fromFront) {
      if (isVotingClosed) {
        showToast('目前已截止投票或鎖定編輯，無法刪除選項', 'error');
        return;
      }
      if (!sub.createdBy || sub.createdBy.trim() !== userName.trim()) {
        showToast('預設選項或他人新增的選項無法刪除', 'error');
        return;
      }
    }
    setConfirmDialog({
      title: '確認刪除此小主題？',
      description: `確定要刪除「${sub.title}」嗎？此操作將一併移除該小主題的 ${sub.votes.length} 筆投票紀錄。`,
      confirmLabel: '確定刪除',
      onConfirm: () => {
        setData((prev) => ({
          ...prev,
          directions: prev.directions.map((dir) => {
            if (dir.id !== directionId) return dir;
            return {
              ...dir,
              topics: dir.topics.map((topic) =>
                topic.id === topicId
                  ? { ...topic, subtopics: topic.subtopics.filter((s) => s.id !== sub.id) }
                  : topic
              )
            };
          })
        }));
        setConfirmDialog(null);
        showToast('已刪除該小主題。');
      }
    });
  };

  // 後台：重設為範例資料
  const requestResetData = () => {
    setConfirmDialog({
      title: '重設為預設範例資料？',
      description: '這將會清除您目前所有自訂的活動資訊、大方向、主題、小主題與投票紀錄，並還原成系統預設範例。',
      confirmLabel: '確認重設',
      onConfirm: () => {
        setData(DEFAULT_DATA);
        setConfirmDialog(null);
        showToast('已還原為預設範例資料。');
      }
    });
  };

  // 後台：匯出 JSON 備份（完整保存您調整好的文字與投票紀錄）
  const handleExportBackupJSON = () => {
    try {
      const jsonContent = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeTitle = (data.eventTitle || '主題投票備份').replace(/[\\/:*?"<>|]/g, '_');
      link.href = url;
      link.setAttribute('download', `${safeTitle}_備份.json`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('已下載完整文字與資料備份（JSON）！');
    } catch (error) {
      console.error('匯出備份失敗:', error);
      showToast('匯出備份失敗，請稍後再試', 'error');
    }
  };

  // 後台：匯入 JSON 備份（還原先前保存的文字與資料）
  const handleImportBackupJSON = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed && Array.isArray(parsed.directions)) {
          setData(parsed);
          showToast('已成功匯入並還原您的文字與資料備份！');
        } else {
          showToast('備份檔案格式不正確', 'error');
        }
      } catch (err) {
        console.error('讀取備份失敗:', err);
        showToast('無法解析備份檔案，請確認是否為有效的 JSON 檔', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // 後台：一鍵匯出 CSV（UTF-8 BOM 確保 Excel 開啟不亂碼）
  const handleExportCSV = () => {
    try {
      const escapeCSV = (value) => {
        const str = String(value ?? '');
        if (str.includes('"') || str.includes(',') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      };

      const headers = ['大方向', '主題', '小主題', '小主題總票數', '投票者姓名', '備註', '投票時間'];
      const rows = [headers.join(',')];

      data.directions.forEach((dir) => {
        dir.topics.forEach((topic) => {
          topic.subtopics.forEach((sub) => {
            if (sub.votes.length === 0) {
              rows.push(
                [
                  escapeCSV(dir.title),
                  escapeCSV(topic.title),
                  escapeCSV(sub.title),
                  0,
                  escapeCSV('（尚無投票）'),
                  '',
                  ''
                ].join(',')
              );
            } else {
              sub.votes.forEach((v) => {
                rows.push(
                  [
                    escapeCSV(dir.title),
                    escapeCSV(topic.title),
                    escapeCSV(sub.title),
                    sub.votes.length,
                    escapeCSV(v.name),
                    escapeCSV(v.note || ''),
                    escapeCSV(v.createdAt || '')
                  ].join(',')
                );
              });
            }
          });
        });
      });

      const csvContent = '\uFEFF' + rows.join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeTitle = (data.eventTitle || '主題投票結果').replace(/[\\/:*?"<>|]/g, '_');
      link.href = url;
      link.setAttribute('download', `${safeTitle}_投票結果.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('已匯出 CSV 投票結果（支援 Excel 正確顯示中文）');
    } catch (error) {
      console.error('匯出 CSV 失敗:', error);
      showToast('匯出失敗，請稍後再試', 'error');
    }
  };

  // 若處於前台模式且尚未輸入暱稱，顯示乾淨的歡迎與輸入暱稱頁面
  if (activeTab === 'front' && !userName) {
    return (
      <div className="min-h-screen bg-[#F7F4EF] text-[#2C332E] font-sans antialiased flex flex-col justify-between p-4 sm:p-6">
        {/* 右上角低調管理後台入口 */}
        <div className="w-full max-w-5xl mx-auto flex justify-end">
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#647068] hover:text-[#2C332E] hover:bg-white/90 border border-transparent hover:border-[#DCD6CC] transition-all"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>管理後台</span>
          </button>
        </div>

        {/* 中央歡迎卡片 */}
        <main className="w-full max-w-lg mx-auto my-8">
          <div className="bg-white rounded-3xl border border-[#E4DFD6] shadow-[0_8px_30px_rgb(44,51,46,0.06)] p-6 sm:p-10 space-y-6">
            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2C332E] tracking-tight">
                {data.eventTitle}
              </h1>
            </div>

            <form onSubmit={handleEnterWithNickname} className="space-y-4 pt-2 border-t border-[#EAE6DE]">
              <div>
                <label className="block text-sm font-semibold text-[#3D5245] mb-1.5">
                  請先輸入您的姓名或暱稱 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8B9890] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    autoFocus
                    value={welcomeNameInput}
                    onChange={(e) => {
                      setWelcomeNameInput(e.target.value);
                      setWelcomeError('');
                    }}
                    placeholder="例如：王小明"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#D8D2C8] bg-[#FAF9F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3D5245]/20 focus:border-[#3D5245] text-sm sm:text-base transition-colors"
                  />
                </div>
                {welcomeError && (
                  <p className="text-xs font-medium text-rose-600 mt-1.5">{welcomeError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#3D5245] hover:bg-[#2F4036] active:scale-[0.99] text-[#FAF9F6] text-sm sm:text-base font-semibold shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                <span>進入主題投票</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </main>

        <div />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EF] text-[#2C332E] font-sans antialiased">
      {/* 頂部導覽列 */}
      <header className="sticky top-0 z-30 bg-[#F7F4EF]/90 backdrop-blur-md border-b border-[#E4DFD6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#3D5245] text-[#FAF9F6] flex items-center justify-center shrink-0">
              <Vote className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm sm:text-base text-[#2C332E] truncate">
              {data.eventTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* 前台顯示目前使用者身分與更換暱稱按鈕 */}
            {userName && activeTab === 'front' && (
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#E4DFD6] text-xs shadow-sm">
                <User className="w-3.5 h-3.5 text-[#C06C52]" />
                <span className="text-[#5C6660]">
                  你好，<strong className="text-[#2C332E]">{userName}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleChangeNickname}
                  className="inline-flex items-center gap-1 ml-1 pl-2 border-l border-[#E4DFD6] text-[#3D5245] hover:text-[#2F4036] font-medium transition-colors"
                >
                  <LogOut className="w-3 h-3" />
                  <span>更換暱稱</span>
                </button>
              </div>
            )}

            {/* 前台／後台切換分頁 */}
            <nav className="flex items-center bg-[#EBE6DC] p-1 rounded-xl border border-[#DDD7CB] shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('front')}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'front'
                    ? 'bg-white text-[#2C332E] shadow-sm'
                    : 'text-[#647068] hover:text-[#2C332E]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>投票前台</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'admin'
                    ? 'bg-white text-[#2C332E] shadow-sm'
                    : 'text-[#647068] hover:text-[#2C332E]'
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>管理後台</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-5">
        {/* ==================== 參與者前台 ==================== */}
        {activeTab === 'front' && (
          <div className="space-y-4">
            {/* 手機版顯示目前使用者身分列 */}
            <div className="sm:hidden flex items-center justify-between px-3.5 py-2 rounded-xl bg-white border border-[#E6D7C8] text-xs shadow-sm">
              <span className="flex items-center gap-1.5 text-[#6D5A4C]">
                <User className="w-3.5 h-3.5 text-amber-700" />
                你好，<strong className="text-[#3E2F26]">{userName}</strong>
              </span>
              <button
                type="button"
                onClick={handleChangeNickname}
                className="inline-flex items-center gap-1 text-amber-800 font-medium"
              >
                <LogOut className="w-3 h-3" />
                <span>更換暱稱</span>
              </button>
            </div>

            {/* 活動標題與總說明卡片 */}
            <section className="bg-white rounded-2xl border border-[#E4DFD6] px-5 py-4 shadow-[0_4px_20px_rgb(44,51,46,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#2C332E] tracking-tight">
                  {data.eventTitle}
                </h2>
                {(maxVotesPerUser !== null || (data.deadline && !isVotingClosed) || isVotingClosed) && (
                  <div className="flex flex-wrap items-center gap-2">
                    {maxVotesPerUser !== null && (
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          hasReachedUserLimit
                            ? 'bg-rose-50/90 text-rose-700 border-rose-200/80'
                            : 'bg-amber-50/90 text-amber-900 border-amber-200/90'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        每人限投 {maxVotesPerUser} 票（已投 {stats.myVotedCount}/{maxVotesPerUser}）
                      </span>
                    )}
                    {data.deadline && !isVotingClosed && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#F4ECE3] text-[#6B4E3B] border border-[#E6D7C8]">
                        <Clock className="w-3 h-3 text-amber-700" />
                        截止：{formattedDeadline}
                      </span>
                    )}
                    {isVotingClosed && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                        <Lock className="w-3 h-3" />
                        已鎖定／截止投票
                      </span>
                    )}
                  </div>
                )}
              </div>

              {isVotingClosed && (
                <div className="mt-2.5 p-2.5 rounded-xl bg-rose-50/90 border border-rose-200/90 text-xs sm:text-sm text-rose-800 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>
                    {data.isLocked
                      ? '管理員已手動鎖定此投票表單，目前僅供檢視，無法新增或取消投票。'
                      : `已超過截止投票時間（${formattedDeadline}），目前僅供檢視，無法新增或取消投票。`}
                  </span>
                </div>
              )}
            </section>

            {/* 三層架構呈現：兩個大方向 -> 主題卡片 -> 小主題投票列 */}
            {displayedDirections.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-[#DFD1C4] p-10 text-center">
                <Vote className="w-10 h-10 text-[#CBB7A6] mx-auto mb-3" />
                <p className="text-[#6D5A4C] font-medium">目前尚未建立投票方向</p>
              </div>
            ) : (
              <div className="space-y-6 pt-1">
                {displayedDirections.map((direction, dirIndex) => {
                  const DirectionIcon = getTopicIcon(direction.title);
                  const dirIconToUse =
                    direction.title.includes('關係') || direction.title.includes('自我')
                      ? DirectionIcon
                      : Compass;
                  const FinalDirectionIcon = dirIconToUse;
                  return (
                  <section key={direction.id} className="space-y-3">
                    {/* 第一層：大方向區塊標頭 */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b-2 border-[#DCD6CC]">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#3D5245] text-[#FAF9F6] flex items-center justify-center shrink-0 shadow-sm">
                          <FinalDirectionIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg sm:text-xl font-bold text-[#2C332E]">
                              {direction.title}
                            </h3>
                          </div>
                          {direction.description && (
                            <p className="text-xs sm:text-sm text-[#5C6660] mt-0.5 leading-snug">
                              {direction.description}
                            </p>
                          )}
                        </div>
                      </div>
                      {!isVotingClosed && (
                        <button
                          type="button"
                          onClick={() => openCreateTopicModal(direction.id, true)}
                          className="self-start sm:self-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#3D5245] text-[#FAF9F6] hover:bg-[#2F4036] transition-colors shadow-sm shrink-0"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>新增主題</span>
                        </button>
                      )}
                    </div>

                    {/* 該大方向前四高票小主題排行榜 */}
                    {(() => {
                      const topSubtopics = [];
                      direction.topics.forEach((topic) => {
                        topic.subtopics.forEach((sub) => {
                          if (sub.votes.length > 0) {
                            topSubtopics.push({
                              id: sub.id,
                              title: sub.title,
                              topicTitle: topic.title,
                              votesCount: sub.votes.length
                            });
                          }
                        });
                      });
                      topSubtopics.sort((a, b) => b.votesCount - a.votesCount);
                      const topFour = topSubtopics.slice(0, 4);

                      if (topFour.length === 0) return null;

                      return (
                        <div className="bg-gradient-to-br from-[#F2F5F1] to-[#EFEAE1] rounded-xl border border-[#DCE0D8] p-3 shadow-sm">
                          <div className="flex items-center gap-1.5 mb-2">
                            <Trophy className="w-3.5 h-3.5 text-[#C06C52] shrink-0" />
                            <h4 className="text-xs font-bold text-[#2C332E]">
                              目前前四高票
                            </h4>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                            {topFour.map((item, idx) => (
                              <div
                                key={item.id}
                                className="bg-white rounded-lg border border-[#E4DFD6] px-2.5 py-2 flex items-center gap-2 shadow-sm"
                              >
                                <span
                                  className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-bold shrink-0 ${
                                    idx === 0
                                      ? 'bg-[#C06C52] text-white'
                                      : idx === 1
                                      ? 'bg-[#3D5245] text-white'
                                      : idx === 2
                                      ? 'bg-[#7A9182] text-white'
                                      : 'bg-[#E6E2DA] text-[#5C6660]'
                                  }`}
                                >
                                  {idx + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <p className="text-xs font-bold text-[#2C332E] truncate">
                                    {item.title}
                                  </p>
                                  <span className="text-[10px] text-[#7A847D] truncate block">
                                    {item.topicTitle}
                                  </span>
                                </div>
                                <span className="text-[11px] font-bold text-[#A5553E] bg-[#FDF3F0] px-1.5 py-0.5 rounded-full border border-[#F0D5CC] shrink-0">
                                  {item.votesCount} 票
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })()}

                    {/* 第二層：主題卡片列表 */}
                    {direction.topics.length === 0 ? (
                      <div className="bg-white/70 rounded-xl border border-dashed border-[#DFD1C4] p-4 text-center text-xs text-[#8B7361]">
                        此方向下尚未新增主題
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {direction.topics.map((topic) => {
                          const TopicIcon = getTopicIcon(topic.title);
                          return (
                          <div
                            key={topic.id}
                            className="bg-white rounded-xl border border-[#E4DFD6] shadow-[0_2px_12px_rgb(44,51,46,0.04)] overflow-hidden"
                          >
                            {/* 主題標頭 */}
                            <div className="px-4 py-2.5 bg-[#F0F3EE] border-b border-[#E1E6DE] space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2 min-w-0">
                                  <TopicIcon className="w-4 h-4 text-[#C06C52] shrink-0" />
                                  <h4 className="text-sm sm:text-base font-bold text-[#2C332E]">
                                    {topic.title}
                                  </h4>
                                  {topic.createdBy && (
                                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-white text-[#7A6454] border border-[#E6D7C8]">
                                      由 {topic.createdBy} 新增
                                    </span>
                                  )}
                                  {!isVotingClosed &&
                                    topic.createdBy &&
                                    topic.createdBy.trim() === userName.trim() && (
                                      <div className="inline-flex items-center gap-1">
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openEditTopicModal(direction.id, topic, true)
                                          }
                                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-white border border-[#DFD1C4] text-[#6D5A4C] hover:text-[#3E2F26] hover:bg-[#F5EDE4] transition-colors"
                                        >
                                          <Edit3 className="w-2.5 h-2.5" />
                                          <span>編輯</span>
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            requestDeleteTopic(direction.id, topic, true)
                                          }
                                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-white border border-[#DFD1C4] text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                                        >
                                          <Trash2 className="w-2.5 h-2.5" />
                                          <span>刪除</span>
                                        </button>
                                      </div>
                                    )}
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {!isVotingClosed && (
                                    <button
                                      type="button"
                                      onClick={() => openCreateSubtopicModal(direction.id, topic.id, true)}
                                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#3D5245] text-[#FAF9F6] hover:bg-[#2F4036] transition-colors shadow-sm"
                                    >
                                      <Plus className="w-3 h-3" />
                                      <span>新增小主題</span>
                                    </button>
                                  )}
                                  <span className="text-[11px] font-medium text-[#5C6660] bg-white px-2 py-0.5 rounded-full border border-[#DCE0D8] shrink-0">
                                    {topic.subtopics.length} 項
                                  </span>
                                </div>
                              </div>
                              {topic.description && (
                                <div className="flex items-start gap-1.5 text-xs text-[#5C493C] leading-snug">
                                  <Info className="w-3.5 h-3.5 text-amber-700/70 shrink-0 mt-0.5" />
                                  <p>{topic.description}</p>
                                </div>
                              )}
                            </div>

                            {/* 第三層：小主題投票列 */}
                            {topic.subtopics.length === 0 ? (
                              <div className="p-4 text-center text-xs text-[#8B7361]">
                                此主題下尚未新增可投票的小主題
                              </div>
                            ) : (
                              <div className="divide-y divide-[#F0E6DC]">
                                {topic.subtopics.map((sub) => {
                                  const voteCount = sub.votes.length;
                                  const myVote = sub.votes.find(
                                    (v) => v.name.trim() === userName.trim()
                                  );
                                  const isVotedByMe = Boolean(myVote);
                                  const ratioPct =
                                    stats.totalVotes > 0
                                      ? Math.round((voteCount / stats.totalVotes) * 100)
                                      : 0;
                                  const barPct =
                                    stats.maxSubtopicVotes > 0
                                      ? Math.round((voteCount / stats.maxSubtopicVotes) * 100)
                                      : 0;

                                  return (
                                    <div
                                      key={sub.id}
                                      className={`px-4 py-3 transition-colors ${
                                        isVotedByMe
                                          ? 'bg-[#F2F7F3]'
                                          : 'hover:bg-[#FAF9F6]'
                                      }`}
                                    >
                                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        {/* 左側：小主題名稱、說明、票數進度條、投票名單 */}
                                        <div className="flex-1 space-y-1.5 min-w-0">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <h5 className="text-sm sm:text-base font-bold text-[#2C332E]">
                                              {sub.title}
                                            </h5>
                                            {sub.createdBy && (
                                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#F0F3EE] text-[#5C6660] border border-[#DCE0D8]">
                                                由 {sub.createdBy} 新增
                                              </span>
                                            )}
                                            {isVotedByMe && (
                                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#3D5245] text-[#FAF9F6] shadow-sm">
                                                <CheckCircle2 className="w-2.5 h-2.5" />
                                                你已投票
                                              </span>
                                            )}
                                            {!isVotingClosed &&
                                              sub.createdBy &&
                                              sub.createdBy.trim() === userName.trim() && (
                                                <div className="inline-flex items-center gap-1">
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      openEditSubtopicModal(direction.id, topic.id, sub, true)
                                                    }
                                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-white border border-[#DFD1C4] text-[#6D5A4C] hover:text-[#3E2F26] hover:bg-[#FAF5EE] transition-colors"
                                                  >
                                                    <Edit3 className="w-2.5 h-2.5" />
                                                    <span>編輯</span>
                                                  </button>
                                                  <button
                                                    type="button"
                                                    onClick={() =>
                                                      requestDeleteSubtopic(direction.id, topic.id, sub, true)
                                                    }
                                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-white border border-[#DFD1C4] text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                                                  >
                                                    <Trash2 className="w-2.5 h-2.5" />
                                                    <span>刪除</span>
                                                  </button>
                                                </div>
                                              )}
                                          </div>

                                          {sub.description && (
                                            <p className="text-xs text-[#6D5A4C] leading-snug">
                                              {sub.description}
                                            </p>
                                          )}

                                          {/* 票數、進度條與投票名單（精簡併列） */}
                                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                                            <div className="flex items-center gap-2 min-w-[160px] max-w-[220px] flex-1">
                                              <span className="flex items-center gap-1 text-[11px] font-medium text-[#5C493C] shrink-0">
                                                <Users className="w-3 h-3 text-[#A48B78]" />
                                                <strong className="text-[#3E2F26]">{voteCount}</strong> 票
                                                <span className="text-[#8B7361]">({ratioPct}%)</span>
                                              </span>
                                              <div className="flex-1 h-1.5 bg-[#EAE6DE] rounded-full overflow-hidden">
                                                <div
                                                  className={`h-full rounded-full transition-all duration-500 ${
                                                    isVotedByMe ? 'bg-[#C06C52]' : 'bg-[#6F8777]'
                                                  }`}
                                                  style={{ width: `${barPct}%` }}
                                                />
                                              </div>
                                            </div>

                                            {/* 已投票名單標籤（有票時才顯示） */}
                                            {sub.votes.length > 0 && (
                                              <div className="flex flex-wrap items-center gap-1">
                                                {sub.votes.map((v) => {
                                                  const isMe = v.name.trim() === userName.trim();
                                                  const tagColorClass = getParticipantTagStyle(v.name);
                                                  return (
                                                    <span
                                                      key={v.id}
                                                      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border text-[11px] font-medium transition-shadow ${tagColorClass} ${
                                                        isMe ? 'ring-1 ring-[#4A3528]/30 shadow-sm' : ''
                                                      }`}
                                                      title={v.note ? `備註：${v.note}` : '點擊右側 × 可取消投票'}
                                                    >
                                                      <span>
                                                        {v.name}
                                                        {isMe ? ' (你)' : ''}
                                                      </span>
                                                      {!isVotingClosed && (
                                                        <button
                                                          type="button"
                                                          onClick={() =>
                                                            requestRemoveVote(
                                                              direction.id,
                                                              topic.id,
                                                              sub.id,
                                                              sub.title,
                                                              v
                                                            )
                                                          }
                                                          className="opacity-60 hover:opacity-100 hover:text-rose-600 transition-all p-0.5 rounded-full hover:bg-white/60"
                                                          aria-label={`取消 ${v.name} 的投票`}
                                                        >
                                                          <X className="w-2.5 h-2.5" />
                                                        </button>
                                                      )}
                                                    </span>
                                                  );
                                                })}
                                              </div>
                                            )}
                                          </div>
                                        </div>

                                        {/* 右側：投票／取消投票按鈕 */}
                                        <div className="shrink-0 flex sm:justify-end">
                                          {isVotingClosed ? (
                                            <button
                                              type="button"
                                              disabled
                                              className="w-full sm:w-auto py-1.5 px-3.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 bg-[#F2E9DF] text-[#B09B8A] cursor-not-allowed border border-[#E6D7C8]"
                                            >
                                              <Lock className="w-3.5 h-3.5" />
                                              <span>{isVotedByMe ? '已鎖定' : '已截止'}</span>
                                            </button>
                                          ) : isVotedByMe ? (
                                            <button
                                              type="button"
                                              onClick={() =>
                                                requestRemoveVote(
                                                  direction.id,
                                                  topic.id,
                                                  sub.id,
                                                  sub.title,
                                                  myVote
                                                )
                                              }
                                              className="w-full sm:w-auto py-1.5 px-3.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all bg-rose-50/80 hover:bg-rose-100 text-rose-700 border border-rose-200/80"
                                            >
                                              <X className="w-3.5 h-3.5" />
                                              <span>取消投票</span>
                                            </button>
                                          ) : (
                                            <button
                                              type="button"
                                              disabled={hasReachedUserLimit}
                                              onClick={() => handleDirectVote(direction, topic, sub)}
                                              className={`w-full sm:w-auto py-1.5 px-3.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                                                hasReachedUserLimit
                                                  ? 'bg-[#EAE6DE] text-[#9BA39D] cursor-not-allowed border border-[#DCD6CC]'
                                                  : 'bg-[#3D5245] hover:bg-[#2F4036] active:scale-[0.99] text-[#FAF9F6] shadow-sm'
                                              }`}
                                            >
                                              {hasReachedUserLimit ? (
                                                <>
                                                  <AlertCircle className="w-3.5 h-3.5" />
                                                  <span>已達上限</span>
                                                </>
                                              ) : (
                                                <>
                                                  <ThumbsUp className="w-3.5 h-3.5" />
                                                  <span>我要投票</span>
                                                </>
                                              )}
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== 管理員後台 ==================== */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            {/* 後台標題與全域操作按鈕 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#3E2F26]">管理員後台</h2>
                <p className="text-sm text-[#6D5A4C] mt-1">
                  管理投票基本設定、大方向、主題與小主題內容，所有變更皆自動儲存於瀏覽器。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleManualSave}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#4A3528] text-[#FCF9F5] hover:bg-[#3A281E] shadow-sm transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300" />
                  <span>立即儲存</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportBackupJSON}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-[#E6D7C8] text-[#4A3528] hover:bg-[#FAF5EE] shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4 text-emerald-700" />
                  <span>備份文字 (JSON)</span>
                </button>
                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-[#E6D7C8] text-[#4A3528] hover:bg-[#FAF5EE] shadow-sm transition-colors cursor-pointer">
                  <RotateCcw className="w-4 h-4 text-sky-700" />
                  <span>還原備份</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleImportBackupJSON}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-[#E6D7C8] text-[#4A3528] hover:bg-[#FAF5EE] shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4 text-amber-700" />
                  <span>匯出 CSV 投票結果</span>
                </button>
                <button
                  type="button"
                  onClick={requestResetData}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-[#E6D7C8] text-rose-600 hover:bg-rose-50 hover:border-rose-200 shadow-sm transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>重設為範例資料</span>
                </button>
              </div>
            </div>

            {/* 1. 活動基本設定 */}
            <section className="bg-white rounded-2xl border border-[#E8DCD0] p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#3E2F26] mb-4 flex items-center gap-2">
                <Edit3 className="w-4 h-4 text-amber-700" />
                活動基本設定
              </h3>
              <form onSubmit={handleSaveEventInfo} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#4A3528] mb-1.5">
                    活動標題
                  </label>
                  <input
                    type="text"
                    value={eventForm.eventTitle}
                    onChange={(e) =>
                      setEventForm((prev) => ({ ...prev, eventTitle: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 focus:border-amber-700 text-sm"
                    placeholder="輸入活動標題"
                  />
                </div>

                {/* 每人投票上限設定 */}
                <div className="p-4 rounded-xl bg-[#FAF5EE] border border-[#E8DCD0] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#3E2F26]">
                        限制每人最多可投票數
                      </p>
                      <p className="text-xs text-[#6D5A4C] mt-0.5">
                        開啟後，參與者達上限時將無法再投票（取消投票後可重選）。
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setEventForm((prev) => ({
                          ...prev,
                          isLocked: !prev.isLocked
                        }))
                      }
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        eventForm.isLocked
                          ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                          : 'bg-white text-[#6D5A4C] border-[#DFD1C4] hover:bg-[#F5EDE4]'
                      }`}
                    >
                      {eventForm.isLocked ? '已鎖定（點擊解除）' : '未鎖定（點擊鎖定）'}
                    </button>
                  </div>

                  <div className="border-t border-[#E8DCD0] pt-3 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#3E2F26]">
                          設定截止投票時間
                        </p>
                        <p className="text-xs text-[#6D5A4C] mt-0.5">
                          到達指定時間後，系統會自動鎖定前台投票與取消功能。
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setEventForm((prev) => ({
                            ...prev,
                            deadlineEnabled: !prev.deadlineEnabled
                          }))
                        }
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                          eventForm.deadlineEnabled
                            ? 'bg-[#4A3528] text-[#FCF9F5] border-[#4A3528]'
                            : 'bg-white text-[#6D5A4C] border-[#DFD1C4] hover:bg-[#F5EDE4]'
                        }`}
                      >
                        {eventForm.deadlineEnabled ? '已開啟截止時間' : '未設定（點擊設定）'}
                      </button>
                    </div>

                    {eventForm.deadlineEnabled && (
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <label className="text-sm text-[#4A3528] font-medium">
                          截止時間：
                        </label>
                        <input
                          type="datetime-local"
                          value={eventForm.deadline}
                          onChange={(e) =>
                            setEventForm((prev) => ({
                              ...prev,
                              deadline: e.target.value
                            }))
                          }
                          className="px-3 py-1.5 rounded-lg border border-[#DFD1C4] bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#4A3528] hover:bg-[#3A281E] text-[#FCF9F5] text-sm font-medium transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>儲存活動設定</span>
                  </button>
                </div>
              </form>
            </section>

            {/* 2. 三層結構管理（大方向 -> 主題 -> 小主題） */}
            <section className="bg-white rounded-2xl border border-[#E8DCD0] p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-[#3E2F26] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-amber-700" />
                    三層結構管理（大方向 / 主題 / 小主題）
                  </h3>
                  <p className="text-xs text-[#6D5A4C] mt-0.5">
                    可自由編輯兩個大方向及其底下的主題、小主題內容，並檢視或移除特定投票者紀錄。
                  </p>
                </div>
                {data.directions.length < 2 && (
                  <button
                    type="button"
                    onClick={openCreateDirectionModal}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#4A3528] hover:bg-[#3A281E] text-[#FCF9F5] text-sm font-semibold shadow-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>新增大方向</span>
                  </button>
                )}
              </div>

              {data.directions.length === 0 ? (
                <div className="border border-dashed border-[#DFD1C4] rounded-xl p-10 text-center text-[#8B7361] text-sm">
                  目前還沒有任何大方向，請點擊右上角「新增大方向」建立。
                </div>
              ) : (
                <div className="space-y-6">
                  {data.directions.map((dir, dIdx) => (
                    <div
                      key={dir.id}
                      className="rounded-2xl border-2 border-[#E6D7C8] bg-[#FCF9F5] overflow-hidden"
                    >
                      {/* 大方向列 */}
                      <div className="px-5 py-4 bg-[#F4ECE3] border-b border-[#E6D7C8] flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-bold text-[#3E2F26] text-base sm:text-lg">
                              {dir.title}
                            </h4>
                          </div>
                          {dir.description && (
                            <p className="text-xs text-[#6D5A4C]">{dir.description}</p>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => openCreateTopicModal(dir.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#4A3528] text-[#FCF9F5] hover:bg-[#3A281E] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>新增主題</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditDirectionModal(dir)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-[#4A3528] hover:bg-[#FAF5EE] transition-colors"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>編輯</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDeleteDirection(dir)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>刪除</span>
                          </button>
                        </div>
                      </div>

                      {/* 主題列表 */}
                      <div className="p-4 sm:p-5 space-y-4">
                        {dir.topics.length === 0 ? (
                          <div className="text-center py-6 text-xs text-[#8B7361] border border-dashed border-[#DFD1C4] rounded-xl bg-white/60">
                            此大方向下尚無主題，請點擊上方「新增主題」。
                          </div>
                        ) : (
                          dir.topics.map((topic) => {
                            const TopicIcon = getTopicIcon(topic.title);
                            return (
                            <div
                              key={topic.id}
                              className="rounded-xl border border-[#E6D7C8] bg-white overflow-hidden"
                            >
                              <div className="px-4 py-3 bg-[#FAF5EE] border-b border-[#EDE1D5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div className="space-y-0.5">
                                  <div className="flex flex-wrap items-center gap-2 font-bold text-[#3E2F26] text-sm sm:text-base">
                                    <TopicIcon className="w-4 h-4 text-amber-700 shrink-0" />
                                    <span>{topic.title}</span>
                                    {topic.createdBy && (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white text-[#7A6454] border border-[#E6D7C8]">
                                        由 {topic.createdBy} 新增
                                      </span>
                                    )}
                                  </div>
                                  {topic.description && (
                                    <p className="text-xs text-[#6D5A4C] pl-6">{topic.description}</p>
                                  )}
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => openCreateSubtopicModal(dir.id, topic.id)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200 transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
                                    <span>新增小主題</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => openEditTopicModal(dir.id, topic)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-[#4A3528] hover:bg-[#FAF5EE] transition-colors"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                    <span>編輯</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => requestDeleteTopic(dir.id, topic)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-rose-600 hover:bg-rose-50 transition-colors"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>刪除</span>
                                  </button>
                                </div>
                              </div>

                              {/* 小主題與投票明細列表 */}
                              <div className="divide-y divide-[#F0E6DC]">
                                {topic.subtopics.length === 0 ? (
                                  <div className="px-4 py-5 text-xs text-[#8B7361] text-center">
                                    此主題下尚無小主題，請點擊「新增小主題」。
                                  </div>
                                ) : (
                                  topic.subtopics.map((sub) => (
                                    <div key={sub.id} className="p-4 space-y-3">
                                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                        <div className="space-y-0.5">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-semibold text-[#3E2F26] text-sm">
                                              {sub.title}
                                            </span>
                                            {sub.createdBy && (
                                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F4ECE3] text-[#7A6454] border border-[#E6D7C8]">
                                                由 {sub.createdBy} 新增
                                              </span>
                                            )}
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200">
                                              {sub.votes.length} 票
                                            </span>
                                          </div>
                                          {sub.description && (
                                            <p className="text-xs text-[#6D5A4C]">
                                              {sub.description}
                                            </p>
                                          )}
                                        </div>
                                        <div className="flex items-center gap-1.5 shrink-0">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              openEditSubtopicModal(dir.id, topic.id, sub)
                                            }
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-[#4A3528] hover:bg-[#FAF5EE] transition-colors"
                                          >
                                            <Edit3 className="w-3 h-3" />
                                            <span>編輯</span>
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              requestDeleteSubtopic(dir.id, topic.id, sub)
                                            }
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-[#DFD1C4] text-rose-600 hover:bg-rose-50 transition-colors"
                                          >
                                            <Trash2 className="w-3 h-3" />
                                            <span>刪除</span>
                                          </button>
                                        </div>
                                      </div>

                                      {/* 投票者明細 */}
                                      <div className="bg-[#FCF9F5] rounded-lg border border-[#EDE1D5] overflow-hidden">
                                        {sub.votes.length === 0 ? (
                                          <div className="px-3 py-2 text-xs text-[#A48B78]">
                                            尚無投票紀錄
                                          </div>
                                        ) : (
                                          <ul className="divide-y divide-[#F0E6DC]">
                                            {sub.votes.map((v) => (
                                              <li
                                                key={v.id}
                                                className="px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                                              >
                                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                                  <span className="font-semibold text-[#3E2F26]">
                                                    {v.name}
                                                  </span>
                                                  {v.note && (
                                                    <span className="inline-flex items-center gap-1 text-[#6D5A4C]">
                                                      <MessageSquare className="w-3 h-3 text-amber-700/70" />
                                                      {v.note}
                                                    </span>
                                                  )}
                                                  {v.createdAt && (
                                                    <span className="text-[11px] text-[#A48B78]">
                                                      {v.createdAt}
                                                    </span>
                                                  )}
                                                </div>
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    requestRemoveVote(
                                                      dir.id,
                                                      topic.id,
                                                      sub.id,
                                                      sub.title,
                                                      v
                                                    )
                                                  }
                                                  className="self-end sm:self-auto font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2 py-0.5 rounded-md transition-colors"
                                                >
                                                  移除投票
                                                </button>
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>
                            </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* ==================== 後台：大方向 新增／編輯彈窗 ==================== */}
      {directionModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3E2F26]/45 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-[#E8DCD0] shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#F0E6DC] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#3E2F26]">
                {directionModal.editingId ? '編輯大方向' : '新增大方向'}
              </h3>
              <button
                type="button"
                onClick={() =>
                  setDirectionModal({ open: false, editingId: null, title: '', description: '', error: '' })
                }
                className="text-[#A48B78] hover:text-[#3E2F26] p-1 rounded-lg hover:bg-[#F5EDE4]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveDirection} className="p-6 space-y-4">
              {directionModal.error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {directionModal.error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  大方向名稱 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  autoFocus
                  value={directionModal.title}
                  onChange={(e) =>
                    setDirectionModal((prev) => ({ ...prev, title: e.target.value, error: '' }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm"
                  placeholder="例如：自我探索與情緒安頓"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  簡短說明 <span className="text-[#9C8675] font-normal">(選填)</span>
                </label>
                <textarea
                  rows={2}
                  value={directionModal.description}
                  onChange={(e) =>
                    setDirectionModal((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm resize-none"
                  placeholder="說明這個方向的範疇與適合對象"
                />
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setDirectionModal({ open: false, editingId: null, title: '', description: '', error: '' })
                  }
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[#6D5A4C] hover:bg-[#F5EDE4]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#4A3528] hover:bg-[#3A281E] text-[#FCF9F5]"
                >
                  {directionModal.editingId ? '儲存變更' : '新增'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== 後台：主題 新增／編輯彈窗 ==================== */}
      {topicModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3E2F26]/45 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-[#E8DCD0] shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#F0E6DC] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#3E2F26]">
                {topicModal.editingId ? '編輯主題' : '新增主題'}
              </h3>
              <button
                type="button"
                onClick={() =>
                  setTopicModal({ open: false, directionId: null, editingId: null, title: '', description: '', error: '' })
                }
                className="text-[#A48B78] hover:text-[#3E2F26] p-1 rounded-lg hover:bg-[#F5EDE4]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTopic} className="p-6 space-y-4">
              {topicModal.error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {topicModal.error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  主題名稱 <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  {(() => {
                    const PreviewIcon = getTopicIcon(topicModal.title);
                    return (
                      <PreviewIcon className="w-4 h-4 text-amber-700 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    );
                  })()}
                  <input
                    type="text"
                    autoFocus
                    value={topicModal.title}
                    onChange={(e) =>
                      setTopicModal((prev) => ({ ...prev, title: e.target.value, error: '' }))
                    }
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm"
                    placeholder="例如：情緒覺察與壓力舒緩"
                  />
                </div>
                <p className="text-[11px] text-[#8B7361] mt-1">
                  左側圖示會依據您輸入的關鍵字自動配對並顯示於該主題標題前
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  簡短說明 <span className="text-[#9C8675] font-normal">(選填)</span>
                </label>
                <textarea
                  rows={2}
                  value={topicModal.description}
                  onChange={(e) =>
                    setTopicModal((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm resize-none"
                  placeholder="輸入此主題的補充說明"
                />
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setTopicModal({ open: false, directionId: null, editingId: null, title: '', description: '', error: '' })
                  }
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[#6D5A4C] hover:bg-[#F5EDE4]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#4A3528] hover:bg-[#3A281E] text-[#FCF9F5]"
                >
                  {topicModal.editingId ? '儲存變更' : '新增'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== 後台：小主題 新增／編輯彈窗 ==================== */}
      {subtopicModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3E2F26]/45 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-[#E8DCD0] shadow-xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#F0E6DC] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#3E2F26]">
                {subtopicModal.editingId ? '編輯小主題' : '新增小主題'}
              </h3>
              <button
                type="button"
                onClick={() =>
                  setSubtopicModal({
                    open: false,
                    directionId: null,
                    topicId: null,
                    editingId: null,
                    title: '',
                    description: '',
                    error: '',
                    fromFront: false
                  })
                }
                className="text-[#A48B78] hover:text-[#3E2F26] p-1 rounded-lg hover:bg-[#F5EDE4]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSubtopic} className="p-6 space-y-4">
              {subtopicModal.error && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {subtopicModal.error}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  小主題名稱 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  autoFocus
                  value={subtopicModal.title}
                  onChange={(e) =>
                    setSubtopicModal((prev) => ({ ...prev, title: e.target.value, error: '' }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm"
                  placeholder="例如：正念呼吸與 5 分鐘日常減壓練習"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4A3528] mb-1">
                  簡短說明 <span className="text-[#9C8675] font-normal">(選填)</span>
                </label>
                <textarea
                  rows={2}
                  value={subtopicModal.description}
                  onChange={(e) =>
                    setSubtopicModal((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFD1C4] bg-[#FCF9F5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-700/20 text-sm resize-none"
                  placeholder="簡單描述此小主題預計討論的內容"
                />
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setSubtopicModal({
                      open: false,
                      directionId: null,
                      topicId: null,
                      editingId: null,
                      title: '',
                      description: '',
                      error: '',
                      fromFront: false
                    })
                  }
                  className="px-4 py-2 rounded-xl text-sm font-medium text-[#6D5A4C] hover:bg-[#F5EDE4]"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#4A3528] hover:bg-[#3A281E] text-[#FCF9F5]"
                >
                  {subtopicModal.editingId ? '儲存變更' : '新增'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== 自訂確認對話框 ==================== */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3E2F26]/45 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-[#E8DCD0] shadow-xl w-full max-w-sm p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#3E2F26]">{confirmDialog.title}</h3>
            <p className="text-sm text-[#6D5A4C] leading-relaxed">{confirmDialog.description}</p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-[#6D5A4C] hover:bg-[#F5EDE4] transition-colors"
              >
                取消
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-sm transition-colors"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 通知 Toast ==================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div
            className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-50 text-rose-800 border-rose-200'
                : 'bg-[#3D5245] text-[#FAF9F6] border-[#2F4036]'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#E6A895] shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
