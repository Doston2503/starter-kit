/* ==========================================================================
   i18n — UZ / RU / EN translation strings
   Usage: window.t('users.title')   →   "Foydalanuvchilar"
   ========================================================================== */
window.I18N = {
  uz: {
    common: {
      app: "Admin Panel",
      search: "Qidirish…",
      cancel: "Bekor qilish",
      save: "Saqlash",
      delete: "O‘chirish",
      edit: "Tahrirlash",
      create: "Yaratish",
      export: "Eksport",
      filters: "Filterlar",
      apply: "Qo‘llash",
      reset: "Tozalash",
      noResults: "Natija topilmadi",
      loading: "Yuklanmoqda…",
      saved: "Saqlandi",
      deleted: "O‘chirildi",
      created: "Yaratildi",
      updated: "Yangilandi",
      selected: "tanlangan",
      page: "Sahifa",
      of: "dan",
      perPage: "har sahifada",
      newest: "Yangi",
      oldest: "Eski",
      light: "Yorug‘",
      dark: "Tungi",
      sidebar: "Sidebar",
      theme: "Tema",
      language: "Til",
      profile: "Profil",
      settings: "Sozlamalar",
      logout: "Chiqish"
    },
    nav: {
      dashboard: "Boshqaruv paneli",
      users: "Foydalanuvchilar",
      analytics: "Analitika",
      products: "Mahsulotlar",
      orders: "Buyurtmalar",
      messages: "Xabarlar",
      settings: "Sozlamalar",
      main: "Asosiy",
      management: "Boshqaruv",
      system: "Tizim"
    },
    dashboard: {
      title: "Boshqaruv paneli",
      sub: "Tizimning umumiy ko‘rsatkichlari va so‘nggi faoliyat.",
      kpi: {
        totalUsers: "Jami foydalanuvchilar",
        activeNow: "Hozir faol",
        revenue: "Daromad (oy)",
        conversion: "Konversiya"
      },
      activity: "So‘nggi faoliyat",
      activitySub: "Tizimda yuz bergan oxirgi voqealar.",
      quickActions: "Tezkor amallar",
      systemStatus: "Tizim holati",
      operational: "Ishlamoqda",
      degraded: "Sekin",
      maintenance: "Texnik xizmat"
    },
    users: {
      title: "Foydalanuvchilar",
      sub: "Tizim foydalanuvchilarini boshqaring — yarating, tahrirlang, o‘chiring.",
      new: "Yangi foydalanuvchi",
      searchPlaceholder: "Ism yoki email bo‘yicha qidirish…",
      status: {
        all: "Barchasi",
        active: "Faol",
        pending: "Kutilmoqda",
        invited: "Taklif qilingan",
        suspended: "Bloklangan"
      },
      role: "Rol",
      cols: {
        user: "Foydalanuvchi",
        role: "Rol",
        status: "Holat",
        joined: "Qo‘shilgan",
        lastSeen: "Oxirgi faol"
      },
      roles: { admin: "Administrator", manager: "Menejer", editor: "Muharrir", viewer: "Ko‘ruvchi" },
      empty: "Hali foydalanuvchi yo‘q",
      emptySub: "Yangi foydalanuvchi qo‘shing yoki filterlarni tozalang.",
      bulk: { selected: "ta tanlandi", deactivate: "Bloklash", export: "Eksport", remove: "O‘chirish" },
      delete: { title: "Foydalanuvchini o‘chirasizmi?", body: "Bu amalni qaytarib bo‘lmaydi. Foydalanuvchining barcha ma’lumotlari o‘chiriladi." }
    },
    editor: {
      newTitle: "Yangi foydalanuvchi",
      editTitle: "Foydalanuvchini tahrirlash",
      sub: "Asosiy ma’lumotlarni kiriting va kerakli ruxsatlarni belgilang.",
      sections: {
        profile: "Profil",
        access: "Ruxsatlar",
        prefs: "Sozlamalar"
      },
      fields: {
        avatar: "Avatar",
        firstName: "Ism",
        lastName: "Familiya",
        email: "Email",
        phone: "Telefon",
        role: "Rol",
        department: "Bo‘lim",
        status: "Holat",
        bio: "Qisqacha tarjimai hol",
        sendInvite: "Email orqali taklif yuborish",
        twoFA: "Ikki bosqichli autentifikatsiya",
        notifications: "Bildirishnoma yuborish"
      },
      placeholders: {
        firstName: "Aliyev",
        lastName: "Sherzod",
        email: "user@example.com",
        phone: "+998 (90) 123-45-67",
        bio: "Bir necha so‘z…"
      },
      saving: "Saqlanmoqda…",
      hint: { email: "Bu manzilga taklif xati yuboriladi.", avatar: "PNG yoki JPG. Maksimal 2MB." }
    }
  },
  ru: {
    common: {
      app: "Админ-панель",
      search: "Поиск…",
      cancel: "Отмена",
      save: "Сохранить",
      delete: "Удалить",
      edit: "Редактировать",
      create: "Создать",
      export: "Экспорт",
      filters: "Фильтры",
      apply: "Применить",
      reset: "Сбросить",
      noResults: "Ничего не найдено",
      loading: "Загрузка…",
      saved: "Сохранено",
      deleted: "Удалено",
      created: "Создано",
      updated: "Обновлено",
      selected: "выбрано",
      page: "Страница",
      of: "из",
      perPage: "на странице",
      newest: "Новые",
      oldest: "Старые",
      light: "Светлая",
      dark: "Тёмная",
      sidebar: "Сайдбар",
      theme: "Тема",
      language: "Язык",
      profile: "Профиль",
      settings: "Настройки",
      logout: "Выйти"
    },
    nav: {
      dashboard: "Главная",
      users: "Пользователи",
      analytics: "Аналитика",
      products: "Товары",
      orders: "Заказы",
      messages: "Сообщения",
      settings: "Настройки",
      main: "Основное",
      management: "Управление",
      system: "Система"
    },
    dashboard: {
      title: "Главная",
      sub: "Общие показатели системы и последние действия.",
      kpi: {
        totalUsers: "Всего пользователей",
        activeNow: "Активны сейчас",
        revenue: "Доход (месяц)",
        conversion: "Конверсия"
      },
      activity: "Последние действия",
      activitySub: "Недавние события в системе.",
      quickActions: "Быстрые действия",
      systemStatus: "Состояние системы",
      operational: "Работает",
      degraded: "Замедлено",
      maintenance: "Тех. обслуживание"
    },
    users: {
      title: "Пользователи",
      sub: "Управляйте пользователями — создавайте, редактируйте, удаляйте.",
      new: "Новый пользователь",
      searchPlaceholder: "Поиск по имени или email…",
      status: {
        all: "Все",
        active: "Активные",
        pending: "Ожидают",
        invited: "Приглашённые",
        suspended: "Заблокированы"
      },
      role: "Роль",
      cols: {
        user: "Пользователь",
        role: "Роль",
        status: "Статус",
        joined: "Регистрация",
        lastSeen: "Был(а)"
      },
      roles: { admin: "Администратор", manager: "Менеджер", editor: "Редактор", viewer: "Наблюдатель" },
      empty: "Пользователей пока нет",
      emptySub: "Добавьте первого пользователя или сбросьте фильтры.",
      bulk: { selected: "выбрано", deactivate: "Заблокировать", export: "Экспорт", remove: "Удалить" },
      delete: { title: "Удалить пользователя?", body: "Это действие нельзя отменить. Все данные пользователя будут удалены." }
    },
    editor: {
      newTitle: "Новый пользователь",
      editTitle: "Редактировать пользователя",
      sub: "Заполните основную информацию и назначьте права доступа.",
      sections: {
        profile: "Профиль",
        access: "Доступ",
        prefs: "Настройки"
      },
      fields: {
        avatar: "Аватар",
        firstName: "Имя",
        lastName: "Фамилия",
        email: "Email",
        phone: "Телефон",
        role: "Роль",
        department: "Отдел",
        status: "Статус",
        bio: "О себе",
        sendInvite: "Отправить приглашение по email",
        twoFA: "Двухфакторная аутентификация",
        notifications: "Получать уведомления"
      },
      placeholders: {
        firstName: "Иван",
        lastName: "Иванов",
        email: "user@example.com",
        phone: "+998 (90) 123-45-67",
        bio: "Несколько слов…"
      },
      saving: "Сохранение…",
      hint: { email: "На этот адрес будет отправлено приглашение.", avatar: "PNG или JPG. Максимум 2 МБ." }
    }
  },
  en: {
    common: {
      app: "Admin Panel",
      search: "Search…",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      create: "Create",
      export: "Export",
      filters: "Filters",
      apply: "Apply",
      reset: "Reset",
      noResults: "No results",
      loading: "Loading…",
      saved: "Saved",
      deleted: "Deleted",
      created: "Created",
      updated: "Updated",
      selected: "selected",
      page: "Page",
      of: "of",
      perPage: "per page",
      newest: "Newest",
      oldest: "Oldest",
      light: "Light",
      dark: "Dark",
      sidebar: "Sidebar",
      theme: "Theme",
      language: "Language",
      profile: "Profile",
      settings: "Settings",
      logout: "Sign out"
    },
    nav: {
      dashboard: "Dashboard",
      users: "Users",
      analytics: "Analytics",
      products: "Products",
      orders: "Orders",
      messages: "Messages",
      settings: "Settings",
      main: "Main",
      management: "Management",
      system: "System"
    },
    dashboard: {
      title: "Dashboard",
      sub: "Overall system metrics and recent activity.",
      kpi: {
        totalUsers: "Total users",
        activeNow: "Active now",
        revenue: "Revenue (mo)",
        conversion: "Conversion"
      },
      activity: "Recent activity",
      activitySub: "Latest events in the system.",
      quickActions: "Quick actions",
      systemStatus: "System status",
      operational: "Operational",
      degraded: "Degraded",
      maintenance: "Maintenance"
    },
    users: {
      title: "Users",
      sub: "Manage system users — create, edit, delete.",
      new: "New user",
      searchPlaceholder: "Search by name or email…",
      status: {
        all: "All",
        active: "Active",
        pending: "Pending",
        invited: "Invited",
        suspended: "Suspended"
      },
      role: "Role",
      cols: {
        user: "User",
        role: "Role",
        status: "Status",
        joined: "Joined",
        lastSeen: "Last seen"
      },
      roles: { admin: "Administrator", manager: "Manager", editor: "Editor", viewer: "Viewer" },
      empty: "No users yet",
      emptySub: "Add your first user or clear the filters.",
      bulk: { selected: "selected", deactivate: "Suspend", export: "Export", remove: "Delete" },
      delete: { title: "Delete user?", body: "This action cannot be undone. All user data will be permanently removed." }
    },
    editor: {
      newTitle: "New user",
      editTitle: "Edit user",
      sub: "Fill in the basic information and assign access rights.",
      sections: {
        profile: "Profile",
        access: "Access",
        prefs: "Preferences"
      },
      fields: {
        avatar: "Avatar",
        firstName: "First name",
        lastName: "Last name",
        email: "Email",
        phone: "Phone",
        role: "Role",
        department: "Department",
        status: "Status",
        bio: "Bio",
        sendInvite: "Send invitation email",
        twoFA: "Two-factor authentication",
        notifications: "Receive notifications"
      },
      placeholders: {
        firstName: "Jane",
        lastName: "Doe",
        email: "user@example.com",
        phone: "+998 (90) 123-45-67",
        bio: "A few words…"
      },
      saving: "Saving…",
      hint: { email: "An invitation will be sent to this address.", avatar: "PNG or JPG. Max 2MB." }
    }
  }
};

window.t = function (key, lang) {
  const l = lang || window.__lang || "uz";
  const dict = window.I18N[l] || window.I18N.uz;
  return key.split(".").reduce((acc, k) => (acc && acc[k] != null ? acc[k] : null), dict) ?? key;
};
