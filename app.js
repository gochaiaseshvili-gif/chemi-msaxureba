(() => {
  const STORAGE_KEY = 'chemi_msaxureba_v1';
  const TIMER_KEY = 'chemi_msaxureba_timer_v1';

  const MONTHS_KA = [
    'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
    'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'
  ];

  const ROLE_LABELS = {
    publisher: 'მაუწყებელი',
    aux15: 'დამხმარე პიონერი (15 სთ)',
    aux30: 'დამხმარე პიონერი (30 სთ)',
    pioneer: 'პიონერი (50 სთ)',
    custom: 'საკუთარი მიზანი'
  };

  const ROLE_GOALS = {
    publisher: 0,
    aux15: 15,
    aux30: 30,
    pioneer: 50
  };

  // State
  let state = loadState();
  let currentYear = new Date().getFullYear();
  let currentMonth = new Date().getMonth(); // 0-11
  let timerState = loadTimer();
  let timerInterval = null;
  let deferredPrompt = null;

  // Elements
  const els = {
    adminOpenBtn: document.getElementById('adminOpenBtn'),
    installBtn: document.getElementById('installBtn'),
    announcementBanner: document.getElementById('announcementBanner'),
    editEventsBannerBtn: document.getElementById('editEventsBannerBtn'),
    announcementText: document.getElementById('announcementText'),
    announcementImage: document.getElementById('announcementImage'),
    announcementAudioPlayer: document.getElementById('announcementAudioPlayer'),
    announcementFileWrap: document.getElementById('announcementFileWrap'),
    announcementImgDeleteBtn: document.getElementById('announcementImgDeleteBtn'),
    announcementEditorModal: document.getElementById('announcementEditorModal'),
    annEditorModalTitle: document.getElementById('annEditorModalTitle'),
    annEditIdInput: document.getElementById('annEditIdInput'),
    annEditExpiryInput: document.getElementById('annEditExpiryInput'),
    closeAnnEditorModalBtn: document.getElementById('closeAnnEditorModalBtn'),
    annEditorForm: document.getElementById('annEditorForm'),
    annEditText: document.getElementById('annEditText'),
    annEmojiBar: document.getElementById('annEmojiBar'),
    annEditImgInput: document.getElementById('annEditImgInput'),
    annEditAudioBtn: document.getElementById('annEditAudioBtn'),
    annEditFileInput: document.getElementById('annEditFileInput'),
    annAudioRecStatus: document.getElementById('annAudioRecStatus'),
    annEditImgPreviewWrap: document.getElementById('annEditImgPreviewWrap'),
    annEditImgPreview: document.getElementById('annEditImgPreview'),
    annEditImgClearBtn: document.getElementById('annEditImgClearBtn'),
    annEditAudioPreviewWrap: document.getElementById('annEditAudioPreviewWrap'),
    annEditAudioPreview: document.getElementById('annEditAudioPreview'),
    annEditAudioClearBtn: document.getElementById('annEditAudioClearBtn'),
    annEditFilePreviewWrap: document.getElementById('annEditFilePreviewWrap'),
    annEditFilePreviewInfo: document.getElementById('annEditFilePreviewInfo'),
    annEditFileClearBtn: document.getElementById('annEditFileClearBtn'),
    annEditClearAllBtn: document.getElementById('annEditClearAllBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    shareAppTopBtn: document.getElementById('shareAppTopBtn'),
    shareAppBtn: document.getElementById('shareAppBtn'),
    shareAppModal: document.getElementById('shareAppModal'),
    closeShareAppModalBtn: document.getElementById('closeShareAppModalBtn'),
    shareAppCongHint: document.getElementById('shareAppCongHint'),
    welcomeCongBadge: document.getElementById('welcomeCongBadge'),
    welcomeBrowserHint: document.getElementById('welcomeBrowserHint'),
    profileSetupModal: document.getElementById('profileSetupModal'),
    profileSetupForm: document.getElementById('profileSetupForm'),
    setupFullNameInput: document.getElementById('setupFullNameInput'),
    setupPhoneInput: document.getElementById('setupPhoneInput'),
    approvalGateModal: document.getElementById('approvalGateModal'),
    approvalGateIcon: document.getElementById('approvalGateIcon'),
    approvalGateTitle: document.getElementById('approvalGateTitle'),
    approvalGateCong: document.getElementById('approvalGateCong'),
    approvalGateText: document.getElementById('approvalGateText'),
    approvalRecheckBtn: document.getElementById('approvalRecheckBtn'),
    toggleClaimAdminBtn: document.getElementById('toggleClaimAdminBtn'),
    claimCongAdminForm: document.getElementById('claimCongAdminForm'),
    claimCongNumberInput: document.getElementById('claimCongNumberInput'),
    claimCongCodeInput: document.getElementById('claimCongCodeInput'),
    claimCongAdminError: document.getElementById('claimCongAdminError'),
    claimCongAdminSubmitBtn: document.getElementById('claimCongAdminSubmitBtn'),
    approvalSignOutBtn: document.getElementById('approvalSignOutBtn'),
    shareAppUrlInput: document.getElementById('shareAppUrlInput'),
    copyShareAppUrlBtn: document.getElementById('copyShareAppUrlBtn'),
    nativeShareAppBtn: document.getElementById('nativeShareAppBtn'),
    shareAppWaLink: document.getElementById('shareAppWaLink'),
    shareAppTgLink: document.getElementById('shareAppTgLink'),
    userRoleBadge: document.getElementById('userRoleBadge'),
    headerCongBadge: document.getElementById('headerCongBadge'),

    greetingName: document.getElementById('greetingName'),
    totalHoursDisplay: document.getElementById('totalHoursDisplay'),
    goalStatusText: document.getElementById('goalStatusText'),
    progressRingWrap: document.getElementById('progressRingWrap'),
    progressRingCircle: document.getElementById('progressRingCircle'),
    progressPctText: document.getElementById('progressPctText'),
    participatedBox: document.getElementById('participatedBox'),
    participatedCheckbox: document.getElementById('participatedCheckbox'),
    heroFieldHours: document.getElementById('heroFieldHours'),
    heroCreditHours: document.getElementById('heroCreditHours'),
    heroRemainingBox: document.getElementById('heroRemainingBox'),
    heroRemainingLabel: document.getElementById('heroRemainingLabel'),
    heroRemainingHours: document.getElementById('heroRemainingHours'),
    paceBanner: document.getElementById('paceBanner'),
    paceMessage: document.getElementById('paceMessage'),
    paceDailyInfo: document.getElementById('paceDailyInfo'),

    timerStateBadge: document.getElementById('timerStateBadge'),
    timerDisplay: document.getElementById('timerDisplay'),
    timerStartPauseBtn: document.getElementById('timerStartPauseBtn'),
    timerSaveBtn: document.getElementById('timerSaveBtn'),
    timerResetBtn: document.getElementById('timerResetBtn'),

    openAddModalBtn: document.getElementById('openAddModalBtn'),
    openCreditModalBtn: document.getElementById('openCreditModalBtn'),
    hoursMinusBtn: document.getElementById('hoursMinusBtn'),
    hoursPlusBtn: document.getElementById('hoursPlusBtn'),
    quickHoursDisplay: document.getElementById('quickHoursDisplay'),
    creditMinusBtn: document.getElementById('creditMinusBtn'),
    creditPlusBtn: document.getElementById('creditPlusBtn'),
    quickCreditDisplay: document.getElementById('quickCreditDisplay'),
    studiesMinusBtn: document.getElementById('studiesMinusBtn'),
    studiesPlusBtn: document.getElementById('studiesPlusBtn'),
    studiesCountDisplay: document.getElementById('studiesCountDisplay'),
    goToReportBtn: document.getElementById('goToReportBtn'),

    addNoteBtn: document.getElementById('addNoteBtn'),
    notesList: document.getElementById('notesList'),
    noteModal: document.getElementById('noteModal'),
    noteModalTitle: document.getElementById('noteModalTitle'),
    closeNoteModalBtn: document.getElementById('closeNoteModalBtn'),
    noteForm: document.getElementById('noteForm'),
    noteIdInput: document.getElementById('noteIdInput'),
    noteTitleInput: document.getElementById('noteTitleInput'),
    noteContentInput: document.getElementById('noteContentInput'),
    noteImgInput: document.getElementById('noteImgInput'),
    noteImgClearBtn: document.getElementById('noteImgClearBtn'),
    noteImgPreview: document.getElementById('noteImgPreview'),
    noteColorPicker: document.getElementById('noteColorPicker'),
    notePinnedCheckbox: document.getElementById('notePinnedCheckbox'),
    deleteNoteBtn: document.getElementById('deleteNoteBtn'),

    progTabDaily: document.getElementById('progTabDaily'),
    progTabAnnouncements: document.getElementById('progTabAnnouncements'),
    progTabMidweek: document.getElementById('progTabMidweek'),
    progTabWeekend: document.getElementById('progTabWeekend'),
    progTabBible: document.getElementById('progTabBible'),
    programView: document.getElementById('programView'),
    shareProgramBtn: document.getElementById('shareProgramBtn'),
    programModal: document.getElementById('programModal'),
    programModalTitle: document.getElementById('programModalTitle'),
    progMidweekEditWrap: document.getElementById('progMidweekEditWrap'),
    progWeekendEditWrap: document.getElementById('progWeekendEditWrap'),
    closeProgramModalBtn: document.getElementById('closeProgramModalBtn'),
    programForm: document.getElementById('programForm'),
    progWeekTitle: document.getElementById('progWeekTitle'),
    progCalendarBtn: document.getElementById('progCalendarBtn'),
    progWeekDatePicker: document.getElementById('progWeekDatePicker'),
    progWeekendDate: document.getElementById('progWeekendDate'),
    progWeekendCalBtn: document.getElementById('progWeekendCalBtn'),
    progWeekendDatePicker: document.getElementById('progWeekendDatePicker'),
    progTopList: document.getElementById('progTopList'),
    progTreasuresList: document.getElementById('progTreasuresList'),
    progMinistryList: document.getElementById('progMinistryList'),
    progLivingList: document.getElementById('progLivingList'),
    progWeekendList: document.getElementById('progWeekendList'),
    progMyAssignment: document.getElementById('progMyAssignment'),
    progLinkInput: document.getElementById('progLinkInput'),
    progWatchtowerLinkInput: document.getElementById('progWatchtowerLinkInput'),
    programLinkBtn: document.getElementById('programLinkBtn'),

    addMapBtn: document.getElementById('addMapBtn'),
    showAvailableTerrBtn: document.getElementById('showAvailableTerrBtn'),
    showMyTerrBtn: document.getElementById('showMyTerrBtn'),
    availCountBadge: document.getElementById('availCountBadge'),
    myTerrCountBadge: document.getElementById('myTerrCountBadge'),
    myTerritoriesContainer: document.getElementById('myTerritoriesContainer'),
    availableMapsContainer: document.getElementById('availableMapsContainer'),
    availableMapsList: document.getElementById('availableMapsList'),
    assignedMapsContainer: document.getElementById('assignedMapsContainer'),
    assignedMapsList: document.getElementById('assignedMapsList'),
    mapsList: document.getElementById('mapsList'),
    mapModal: document.getElementById('mapModal'),
    mapModalTitle: document.getElementById('mapModalTitle'),
    closeMapModalBtn: document.getElementById('closeMapModalBtn'),
    mapForm: document.getElementById('mapForm'),
    mapIdInput: document.getElementById('mapIdInput'),
    mapTitleInput: document.getElementById('mapTitleInput'),
    mapFrontImageInput: document.getElementById('mapFrontImageInput'),
    mapFrontPreviewWrap: document.getElementById('mapFrontPreviewWrap'),
    mapFrontPreview: document.getElementById('mapFrontPreview'),
    removeFrontImageBtn: document.getElementById('removeFrontImageBtn'),
    mapBackImageInput: document.getElementById('mapBackImageInput'),
    mapBackPreviewWrap: document.getElementById('mapBackPreviewWrap'),
    mapBackPreview: document.getElementById('mapBackPreview'),
    removeBackImageBtn: document.getElementById('removeBackImageBtn'),
    mapLinkInput: document.getElementById('mapLinkInput'),
    mapNoteInput: document.getElementById('mapNoteInput'),
    deleteMapBtn: document.getElementById('deleteMapBtn'),
    mapViewerModal: document.getElementById('mapViewerModal'),
    mapViewerTitle: document.getElementById('mapViewerTitle'),
    mapViewerImg: document.getElementById('mapViewerImg'),
    viewerPrevBtn: document.getElementById('viewerPrevBtn'),
    viewerPageCounter: document.getElementById('viewerPageCounter'),
    viewerNextBtn: document.getElementById('viewerNextBtn'),
    viewerZoomOutBtn: document.getElementById('viewerZoomOutBtn'),
    viewerZoomInBtn: document.getElementById('viewerZoomInBtn'),
    viewerDownloadBtn: document.getElementById('viewerDownloadBtn'),
    closeMapViewerBtn: document.getElementById('closeMapViewerBtn'),

    addHousesModal: document.getElementById('addHousesModal'),
    closeAddHousesModalBtn: document.getElementById('closeAddHousesModalBtn'),
    addHousesForm: document.getElementById('addHousesForm'),
    addHousesMapId: document.getElementById('addHousesMapId'),
    singleHouseInput: document.getElementById('singleHouseInput'),
    rangeFromInput: document.getElementById('rangeFromInput'),
    rangeToInput: document.getElementById('rangeToInput'),
    rangeFilterSelect: document.getElementById('rangeFilterSelect'),
    modalExistingHousesWrap: document.getElementById('modalExistingHousesWrap'),
    modalExistingHousesList: document.getElementById('modalExistingHousesList'),

    houseActionModal: document.getElementById('houseActionModal'),
    houseActionTitle: document.getElementById('houseActionTitle'),
    closeHouseActionBtn: document.getElementById('closeHouseActionBtn'),
    houseCurrentMeta: document.getElementById('houseCurrentMeta'),
    houseGeoInput: document.getElementById('houseGeoInput'),
    saveHouseGeoBtn: document.getElementById('saveHouseGeoBtn'),
    houseGeoActionsRow: document.getElementById('houseGeoActionsRow'),
    houseOpenGeoLink: document.getElementById('houseOpenGeoLink'),
    shareHouseGeoBtn: document.getElementById('shareHouseGeoBtn'),

    addLetterModal: document.getElementById('addLetterModal'),
    addLetterTitle: document.getElementById('addLetterTitle'),
    closeAddLetterBtn: document.getElementById('closeAddLetterBtn'),
    letterPickerGrid: document.getElementById('letterPickerGrid'),
    addLetterForm: document.getElementById('addLetterForm'),
    customLetterInput: document.getElementById('customLetterInput'),

    reportMonthBadge: document.getElementById('reportMonthBadge'),
    reportCommentInput: document.getElementById('reportCommentInput'),
    reportPreviewText: document.getElementById('reportPreviewText'),
    nativeShareBtn: document.getElementById('nativeShareBtn'),
    whatsappShareBtn: document.getElementById('whatsappShareBtn'),
    copyReportBtn: document.getElementById('copyReportBtn'),
    reportSentCheckbox: document.getElementById('reportSentCheckbox'),
    submitToAdminBtn: document.getElementById('submitToAdminBtn'),

    cloudStatusText: document.getElementById('cloudStatusText'),
    cloudSignedOutBox: document.getElementById('cloudSignedOutBox'),
    cloudSignedInBox: document.getElementById('cloudSignedInBox'),
    cloudUserEmail: document.getElementById('cloudUserEmail'),
    cloudUserCongBadge: document.getElementById('cloudUserCongBadge'),
    googleSignInBtn: document.getElementById('googleSignInBtn'),
    googleSignOutBtn: document.getElementById('googleSignOutBtn'),
    syncNowBtn: document.getElementById('syncNowBtn'),

    adminModal: document.getElementById('adminModal'),
    closeAdminModalBtn: document.getElementById('closeAdminModalBtn'),
    adminSharedForm: document.getElementById('adminSharedForm'),
    adminTopCongInput: document.getElementById('adminTopCongInput'),
    adminCongDatalist: document.getElementById('adminCongDatalist'),
    adminTopCongSaveBtn: document.getElementById('adminTopCongSaveBtn'),
    adminFullBackupBtn: document.getElementById('adminFullBackupBtn'),
    fontScaleDecBtn: document.getElementById('fontScaleDecBtn'),
    fontScaleIncBtn: document.getElementById('fontScaleIncBtn'),
    headerFontDecBtn: document.getElementById('headerFontDecBtn'),
    headerFontIncBtn: document.getElementById('headerFontIncBtn'),
    headerFontScaleLabel: document.getElementById('headerFontScaleLabel'),
    fontScaleLabel: document.getElementById('fontScaleLabel'),
    adminCongInviteWrap: document.getElementById('adminCongInviteWrap'),
    adminCongInviteLabel: document.getElementById('adminCongInviteLabel'),
    adminCongInviteUrl: document.getElementById('adminCongInviteUrl'),
    adminCongCopyLinkBtn: document.getElementById('adminCongCopyLinkBtn'),
    adminCongWaLinkBtn: document.getElementById('adminCongWaLinkBtn'),
    adminCongShareLinkBtn: document.getElementById('adminCongShareLinkBtn'),
    adminCongNameInput: document.getElementById('adminCongNameInput'),
    adminAnnouncementInput: document.getElementById('adminAnnouncementInput'),
    adminAnnouncementImgInput: document.getElementById('adminAnnouncementImgInput'),
    adminAnnouncementImgClearBtn: document.getElementById('adminAnnouncementImgClearBtn'),
    adminAnnouncementImgPreview: document.getElementById('adminAnnouncementImgPreview'),
    adminProgLinkInput: document.getElementById('adminProgLinkInput'),
    adminWeekTitleInput: document.getElementById('adminWeekTitleInput'),
    adminBibleReadingInput: document.getElementById('adminBibleReadingInput'),
    adminBibleReaderInput: document.getElementById('adminBibleReaderInput'),
    adminOpenProgramBtn: document.getElementById('adminOpenProgramBtn'),
    adminReportsMonthLbl: document.getElementById('adminReportsMonthLbl'),
    adminRefreshReportsBtn: document.getElementById('adminRefreshReportsBtn'),
    adminExportCsvBtn: document.getElementById('adminExportCsvBtn'),
    adminReportsSummary: document.getElementById('adminReportsSummary'),
    adminReportsList: document.getElementById('adminReportsList'),
    adminMissingReportsWrap: document.getElementById('adminMissingReportsWrap'),
    adminMissingReportsTitle: document.getElementById('adminMissingReportsTitle'),
    adminMissingReportsList: document.getElementById('adminMissingReportsList'),
    adminMeetingForm: document.getElementById('adminMeetingForm'),
    adminMeetingDay: document.getElementById('adminMeetingDay'),
    adminMeetingTime: document.getElementById('adminMeetingTime'),
    adminMeetingPlace: document.getElementById('adminMeetingPlace'),
    adminMeetingMapLink: document.getElementById('adminMeetingMapLink'),
    adminMeetingsList: document.getElementById('adminMeetingsList'),
    quickAddTerritoryBtn: document.getElementById('quickAddTerritoryBtn'),
    terrAdminQuickPanel: document.getElementById('terrAdminQuickPanel'),
    quickOpenTerrAdminBtn: document.getElementById('quickOpenTerrAdminBtn'),
    qTerrAvailCnt: document.getElementById('qTerrAvailCnt'),
    qTerrAssignCnt: document.getElementById('qTerrAssignCnt'),
    qTerrOverdueCnt: document.getElementById('qTerrOverdueCnt'),
    qTerrDoneCnt: document.getElementById('qTerrDoneCnt'),
    qTerrExcelBtn: document.getElementById('qTerrExcelBtn'),
    qTerrPrintBtn: document.getElementById('qTerrPrintBtn'),
    qTerrRefreshBtn: document.getElementById('qTerrRefreshBtn'),
    terrCoordinatorsCard: document.getElementById('terrCoordinatorsCard'),
    terrCoordinatorsList: document.getElementById('terrCoordinatorsList'),
    adminTerrCoord1Name: document.getElementById('adminTerrCoord1Name'),
    adminTerrCoord1Phone: document.getElementById('adminTerrCoord1Phone'),
    adminTerrCoord2Name: document.getElementById('adminTerrCoord2Name'),
    adminTerrCoord2Phone: document.getElementById('adminTerrCoord2Phone'),
    adminSaveTerrCoordsBtn: document.getElementById('adminSaveTerrCoordsBtn'),
    serviceMeetingsCard: document.getElementById('serviceMeetingsCard'),
    serviceMeetingsList: document.getElementById('serviceMeetingsList'),
    personalModeBar: document.getElementById('personalModeBar'),
    showPersonalBibleBtn: document.getElementById('showPersonalBibleBtn'),
    showPersonalServiceBtn: document.getElementById('showPersonalServiceBtn'),
    showPersonalNotesBtn: document.getElementById('showPersonalNotesBtn'),
    showPersonalMyGroupBtn: document.getElementById('showPersonalMyGroupBtn'),
    personalBiblePanel: document.getElementById('personalBiblePanel'),
    personalBibleView: document.getElementById('personalBibleView'),
    personalServicePanel: document.getElementById('personalServicePanel'),
    personalNotesPanel: document.getElementById('personalNotesPanel'),
    personalMyGroupPanel: document.getElementById('personalMyGroupPanel'),
    myGroupExcelWrap: document.getElementById('myGroupExcelWrap'),
    myGroupCountLabel: document.getElementById('myGroupCountLabel'),
    fgAccessPanel: document.getElementById('fgAccessPanel'),
    saveMyGroupBtn: document.getElementById('saveMyGroupBtn'),
    fgSettingsToggleBtn: document.getElementById('fgSettingsToggleBtn'),
    fgSettingsPanel: document.getElementById('fgSettingsPanel'),
    copyMyGroupBtn: document.getElementById('copyMyGroupBtn'),
    fgMissingToggleBtn: document.getElementById('fgMissingToggleBtn'),
    fgYearSummaryBtn: document.getElementById('fgYearSummaryBtn'),
    fgAddGroupBtn: document.getElementById('fgAddGroupBtn'),
    fgExportJsonBtn: document.getElementById('fgExportJsonBtn'),
    fgExportExcelBtn: document.getElementById('fgExportExcelBtn'),
    fgPrintBtn: document.getElementById('fgPrintBtn'),
    fgImportJsonBtn: document.getElementById('fgImportJsonBtn'),
    fgImportJsonInput: document.getElementById('fgImportJsonInput'),
    fgYearSummaryModal: document.getElementById('fgYearSummaryModal'),
    fgYearSummaryTitle: document.getElementById('fgYearSummaryTitle'),
    closeFgYearSummaryBtn: document.getElementById('closeFgYearSummaryBtn'),
    fgYearSummaryBody: document.getElementById('fgYearSummaryBody'),
    fgYearSummaryAvg: document.getElementById('fgYearSummaryAvg'),
    fgToggleEditNamesBtn: document.getElementById('fgToggleEditNamesBtn'),
    fgExportCsvBtn: document.getElementById('fgExportCsvBtn'),
    fgPrevMonthBtn: document.getElementById('fgPrevMonthBtn'),
    fgNextMonthBtn: document.getElementById('fgNextMonthBtn'),
    fgMonthLabel: document.getElementById('fgMonthLabel'),
    fgMonthStrip: document.getElementById('fgMonthStrip'),
    fgGlobalSummary: document.getElementById('fgGlobalSummary'),
    fgGroupTabs: document.getElementById('fgGroupTabs'),
    fgActiveGroupBar: document.getElementById('fgActiveGroupBar'),
    fgActiveGroupTitle: document.getElementById('fgActiveGroupTitle'),
    fgActiveGroupMeta: document.getElementById('fgActiveGroupMeta'),
    fgAddOverseerBtn: document.getElementById('fgAddOverseerBtn'),
    fgEditGroupMetaBtn: document.getElementById('fgEditGroupMetaBtn'),
    fgManageAssistantsBtn: document.getElementById('fgManageAssistantsBtn'),
    fgAddMemberBtn: document.getElementById('fgAddMemberBtn'),
    fgAssistantsModal: document.getElementById('fgAssistantsModal'),
    fgAsstModalTitle: document.getElementById('fgAsstModalTitle'),
    closeFgAsstModalBtn: document.getElementById('closeFgAsstModalBtn'),
    fgAsstEmailInput: document.getElementById('fgAsstEmailInput'),
    fgAsstAddBtn: document.getElementById('fgAsstAddBtn'),
    fgAsstList: document.getElementById('fgAsstList'),
    adminFieldGroupsBox: document.getElementById('adminFieldGroupsBox'),
    adminOpenFieldGroupsBtn: document.getElementById('adminOpenFieldGroupsBtn'),
    adminFieldGroupsSummary: document.getElementById('adminFieldGroupsSummary'),
    adminFieldGroupsList: document.getElementById('adminFieldGroupsList'),
    fieldGroupEditModal: document.getElementById('fieldGroupEditModal'),
    fgModalTitle: document.getElementById('fgModalTitle'),
    closeFgModalBtn: document.getElementById('closeFgModalBtn'),
    fgModalNumber: document.getElementById('fgModalNumber'),
    fgModalName: document.getElementById('fgModalName'),
    fgModalFullName: document.getElementById('fgModalFullName'),
    fgModalOverseer: document.getElementById('fgModalOverseer'),
    fgModalOverseerEmail: document.getElementById('fgModalOverseerEmail'),
    fgMemberEmailsDatalist: document.getElementById('fgMemberEmailsDatalist'),
    fgModalDeleteBtn: document.getElementById('fgModalDeleteBtn'),
    fgModalCancelBtn: document.getElementById('fgModalCancelBtn'),
    fgModalSaveBtn: document.getElementById('fgModalSaveBtn'),
    showNotesTabBtn: document.getElementById('showNotesTabBtn'),
    showRvTabBtn: document.getElementById('showRvTabBtn'),
    rvCountBadge: document.getElementById('rvCountBadge'),
    notesPanel: document.getElementById('notesPanel'),
    returnVisitsPanel: document.getElementById('returnVisitsPanel'),
    addRvBtn: document.getElementById('addRvBtn'),
    returnVisitsList: document.getElementById('returnVisitsList'),
    territoryRvWrap: document.getElementById('territoryRvWrap'),
    territoryRvList: document.getElementById('territoryRvList'),
    returnVisitModal: document.getElementById('returnVisitModal'),
    rvModalTitle: document.getElementById('rvModalTitle'),
    closeRvModalBtn: document.getElementById('closeRvModalBtn'),
    returnVisitForm: document.getElementById('returnVisitForm'),
    rvIdInput: document.getElementById('rvIdInput'),
    rvNameInput: document.getElementById('rvNameInput'),
    rvAddressInput: document.getElementById('rvAddressInput'),
    rvTopicInput: document.getElementById('rvTopicInput'),
    rvNextDateInput: document.getElementById('rvNextDateInput'),
    rvNoteInput: document.getElementById('rvNoteInput'),
    deleteRvBtn: document.getElementById('deleteRvBtn'),
    adminOnlineBox: document.getElementById('adminOnlineBox'),
    adminArchiveBox: document.getElementById('adminArchiveBox'),
    adminArchiveCount: document.getElementById('adminArchiveCount'),
    adminRefreshArchiveBtn: document.getElementById('adminRefreshArchiveBtn'),
    adminArchiveList: document.getElementById('adminArchiveList'),
    adminOnlineCount: document.getElementById('adminOnlineCount'),
    adminOnlineList: document.getElementById('adminOnlineList'),
    homeOnlineBox: document.getElementById('homeOnlineBox'),
    homeOnlineCount: document.getElementById('homeOnlineCount'),
    homeOnlineToggleBtn: document.getElementById('homeOnlineToggleBtn'),
    homeOnlineDetails: document.getElementById('homeOnlineDetails'),
    homeOnlineList: document.getElementById('homeOnlineList'),
    homeRecentWrap: document.getElementById('homeRecentWrap'),
    homeRecentList: document.getElementById('homeRecentList'),
    publisherPreviewBanner: document.getElementById('publisherPreviewBanner'),
    enterPublisherPreviewBtn: document.getElementById('enterPublisherPreviewBtn'),
    exitPublisherPreviewBtn: document.getElementById('exitPublisherPreviewBtn'),
    adminRefreshUsersBtn: document.getElementById('adminRefreshUsersBtn'),
    adminUserFilters: document.getElementById('adminUserFilters'),
    adminUserCongFilterWrap: document.getElementById('adminUserCongFilterWrap'),
    adminUserCongFilter: document.getElementById('adminUserCongFilter'),
    adminTabsBar: document.getElementById('adminTabsBar'),
    adminUsersList: document.getElementById('adminUsersList'),
    adminCongKeyForm: document.getElementById('adminCongKeyForm'),
    keyCongNameInput: document.getElementById('keyCongNameInput'),
    keyCongNumberInput: document.getElementById('keyCongNumberInput'),
    keyClaimCodeInput: document.getElementById('keyClaimCodeInput'),
    keyGenerateCodeBtn: document.getElementById('keyGenerateCodeBtn'),
    keyAllowedEmailInput: document.getElementById('keyAllowedEmailInput'),
    adminRefreshKeysBtn: document.getElementById('adminRefreshKeysBtn'),
    adminCongKeysList: document.getElementById('adminCongKeysList'),
    adminCongMenuBar: document.getElementById('adminCongMenuBar'),
    adminPermsModal: document.getElementById('adminPermsModal'),
    closeAdminPermsModalBtn: document.getElementById('closeAdminPermsModalBtn'),
    adminPermsUserInfo: document.getElementById('adminPermsUserInfo'),
    adminPermsForm: document.getElementById('adminPermsForm'),
    adminPreviewModal: document.getElementById('adminPreviewModal'),
    closeAdminPreviewModalBtn: document.getElementById('closeAdminPreviewModalBtn'),
    adminPreviewBody: document.getElementById('adminPreviewBody'),
    adminPermsUidInput: document.getElementById('adminPermsUidInput'),
    permIsAdminToggle: document.getElementById('permIsAdminToggle'),
    permIsCongAdminWrap: document.getElementById('permIsCongAdminWrap'),
    permIsCongAdminChk: document.getElementById('permIsCongAdminChk'),
    adminPermsProfileWrap: document.getElementById('adminPermsProfileWrap'),
    adminPermsNameInput: document.getElementById('adminPermsNameInput'),
    adminPermsPhoneInput: document.getElementById('adminPermsPhoneInput'),
    adminPermsCongInput: document.getElementById('adminPermsCongInput'),
    adminPermsCheckboxes: document.getElementById('adminPermsCheckboxes'),
    permLifeMinistryChk: document.getElementById('permLifeMinistryChk'),
    permPublicTalksChk: document.getElementById('permPublicTalksChk'),
    permAnnouncementsChk: document.getElementById('permAnnouncementsChk'),
    permOwnGroupChk: document.getElementById('permOwnGroupChk'),
    permCongregationChk: document.getElementById('permCongregationChk'),
    permTerritoriesChk: document.getElementById('permTerritoriesChk'),
    permReportsChk: document.getElementById('permReportsChk'),
    permUsersChk: document.getElementById('permUsersChk'),
    permAllGroupsChk: document.getElementById('permAllGroupsChk'),
    adminTerritoryForm: document.getElementById('adminTerritoryForm'),
    adminTerrEditId: document.getElementById('adminTerrEditId'),
    adminTerrFormHeading: document.getElementById('adminTerrFormHeading'),
    adminTerrNumberInput: document.getElementById('adminTerrNumberInput'),
    adminTerrAreaInput: document.getElementById('adminTerrAreaInput'),
    adminTerrTitleInput: document.getElementById('adminTerrTitleInput'),
    adminTerrHousesFrom: document.getElementById('adminTerrHousesFrom'),
    adminTerrHousesTo: document.getElementById('adminTerrHousesTo'),
    adminTerrHousesFilter: document.getElementById('adminTerrHousesFilter'),
    adminTerrHousesWholeChk: document.getElementById('adminTerrHousesWholeChk'),
    adminTerrExtraRangesWrap: document.getElementById('adminTerrExtraRangesWrap'),
    adminTerrAddRangeBtn: document.getElementById('adminTerrAddRangeBtn'),
    adminTerrCancelEditBtn: document.getElementById('adminTerrCancelEditBtn'),
    adminTerrSubmitBtn: document.getElementById('adminTerrSubmitBtn'),
    adminTerrImagesInput: document.getElementById('adminTerrImagesInput'),
    adminTerrImagesStatus: document.getElementById('adminTerrImagesStatus'),
    adminTerrImagesPreview: document.getElementById('adminTerrImagesPreview'),
    adminTerrLinkInput: document.getElementById('adminTerrLinkInput'),
    adminTerrGpsBtn: document.getElementById('adminTerrGpsBtn'),
    adminTerrAssignSelect: document.getElementById('adminTerrAssignSelect'),
    adminTerrVisibleCheckbox: document.getElementById('adminTerrVisibleCheckbox'),
    adminRefreshTerrBtn: document.getElementById('adminRefreshTerrBtn'),
    adminTerrAvailCnt: document.getElementById('adminTerrAvailCnt'),
    adminTerrAssignCnt: document.getElementById('adminTerrAssignCnt'),
    adminTerrDoneCnt: document.getElementById('adminTerrDoneCnt'),
    adminTerritoriesList: document.getElementById('adminTerritoriesList'),
    adminTerrSearchInput: document.getElementById('adminTerrSearchInput'),
    adminTerrOverdueCnt: document.getElementById('adminTerrOverdueCnt'),
    adminTerrExportCsvBtn: document.getElementById('adminTerrExportCsvBtn'),
    adminTerrPrintBtn: document.getElementById('adminTerrPrintBtn'),
    showCongInfoBtn: document.getElementById('showCongInfoBtn'),
    showCongChatBtn: document.getElementById('showCongChatBtn'),
    chatMembersBadge: document.getElementById('chatMembersBadge'),
    congInfoPanel: document.getElementById('congInfoPanel'),
    congChatPanel: document.getElementById('congChatPanel'),
    addGroupBtn: document.getElementById('addGroupBtn'),
    chatGroupsList: document.getElementById('chatGroupsList'),
    refreshChatDirBtn: document.getElementById('refreshChatDirBtn'),
    chatMemberSearch: document.getElementById('chatMemberSearch'),
    chatDirectoryList: document.getElementById('chatDirectoryList'),
    groupModal: document.getElementById('groupModal'),
    groupModalTitle: document.getElementById('groupModalTitle'),
    closeGroupModalBtn: document.getElementById('closeGroupModalBtn'),
    groupForm: document.getElementById('groupForm'),
    groupIdInput: document.getElementById('groupIdInput'),
    groupNameInput: document.getElementById('groupNameInput'),
    groupMembersChecklist: document.getElementById('groupMembersChecklist'),
    deleteGroupBtn: document.getElementById('deleteGroupBtn'),
    chatModal: document.getElementById('chatModal'),
    chatModalTitle: document.getElementById('chatModalTitle'),
    chatModalSub: document.getElementById('chatModalSub'),
    chatMuteBtn: document.getElementById('chatMuteBtn'),
    chatEditGroupBtn: document.getElementById('chatEditGroupBtn'),
    closeChatModalBtn: document.getElementById('closeChatModalBtn'),
    chatMessagesList: document.getElementById('chatMessagesList'),
    chatEmojiBar: document.getElementById('chatEmojiBar'),
    chatEmojiToggleBtn: document.getElementById('chatEmojiToggleBtn'),
    chatGalleryBtn: document.getElementById('chatGalleryBtn'),
    chatGalleryInput: document.getElementById('chatGalleryInput'),
    chatSendForm: document.getElementById('chatSendForm'),
    chatMessageInput: document.getElementById('chatMessageInput'),
    chatVoiceCancelBtn: document.getElementById('chatVoiceCancelBtn'),
    chatVoiceBtn: document.getElementById('chatVoiceBtn'),
    msgInfoModal: document.getElementById('msgInfoModal'),
    closeMsgInfoModalBtn: document.getElementById('closeMsgInfoModalBtn'),
    msgInfoPreview: document.getElementById('msgInfoPreview'),
    msgInfoSeenTitle: document.getElementById('msgInfoSeenTitle'),
    msgInfoSeenList: document.getElementById('msgInfoSeenList'),
    forwardModal: document.getElementById('forwardModal'),
    closeForwardModalBtn: document.getElementById('closeForwardModalBtn'),
    forwardTargetsList: document.getElementById('forwardTargetsList'),
    assignTerritoryModal: document.getElementById('assignTerritoryModal'),
    assignTerrModalTitle: document.getElementById('assignTerrModalTitle'),
    closeAssignTerrModalBtn: document.getElementById('closeAssignTerrModalBtn'),
    assignTerritoryForm: document.getElementById('assignTerritoryForm'),
    assignTerrIdInput: document.getElementById('assignTerrIdInput'),
    assignTerrManualNameInput: document.getElementById('assignTerrManualNameInput'),
    assignPublishersList: document.getElementById('assignPublishersList'),

    serviceYearLabel: document.getElementById('serviceYearLabel'),
    syTotalHours: document.getElementById('syTotalHours'),
    syActiveMonths: document.getElementById('syActiveMonths'),
    syMaxStudies: document.getElementById('syMaxStudies'),

    settingName: document.getElementById('settingName'),
    settingRole: document.getElementById('settingRole'),
    customGoalGroup: document.getElementById('customGoalGroup'),
    settingCustomGoal: document.getElementById('settingCustomGoal'),
    countHoursForPublisherGroup: document.getElementById('countHoursForPublisherGroup'),
    settingCountHours: document.getElementById('settingCountHours'),
    settingElderName: document.getElementById('settingElderName'),
    saveProfileBtn: document.getElementById('saveProfileBtn'),
    exportBackupBtn: document.getElementById('exportBackupBtn'),
    importBackupInput: document.getElementById('importBackupInput'),
    resetBiblePlanBtn: document.getElementById('resetBiblePlanBtn'),

    entryModal: document.getElementById('entryModal'),
    entryModalTitle: document.getElementById('entryModalTitle'),
    closeEntryModalBtn: document.getElementById('closeEntryModalBtn'),
    entryForm: document.getElementById('entryForm'),
    entryIdInput: document.getElementById('entryIdInput'),
    entryTypeInput: document.getElementById('entryTypeInput'),
    entryDateInput: document.getElementById('entryDateInput'),
    entryHoursInput: document.getElementById('entryHoursInput'),
    entryMinutesInput: document.getElementById('entryMinutesInput'),
    entryNoteInput: document.getElementById('entryNoteInput'),
    deleteEntryBtn: document.getElementById('deleteEntryBtn'),

    welcomeModal: document.getElementById('welcomeModal'),
    welcomeForm: document.getElementById('welcomeForm'),
    welcomeNameInput: document.getElementById('welcomeNameInput'),
    welcomeRoleSelect: document.getElementById('welcomeRoleSelect'),
    welcomeGoogleSignInBtn: document.getElementById('welcomeGoogleSignInBtn'),

    toast: document.getElementById('toast')
  };

  function defaultState() {
    return {
      profile: {
        name: '',
        role: 'publisher',
        customGoal: 20,
        countHoursForPublisher: true,
        elderName: '',
        darkMode: false
      },
      months: {}, // "YYYY-MM": { entries: [{id, type, date, minutes, note}], studies: 0, participated: false, comment: '', sent: false }
      maps: [], // [{id, title, frontImage, backImage, link, note, done}]
      notes: [], // [{id, title, content, updatedAt}]
      returnVisits: [], // [{id, name, address, topic, nextDate, note, updatedAt}]
      serviceMeetings: [], // [{id, day, time, place, mapLink}]
      mutedChats: {}, // { [chatId]: true }
      biblePlan: { years: 1, currentDay: 1, startDate: '', startOffset: 0, doneDays: {}, planPicked: false },
      dailyTextDone: {},
      schedule: {
        midweekDay: 'ხუთშაბათი',
        midweekTime: '19:00',
        weekendDay: 'კვირა',
        weekendTime: '10:00',
        preachDays: ['შაბ'],
        note: ''
      },
      program: {
        weekTitle: '',
        chairman: '',
        openingPrayer: '',
        treasures: '',
        gems: '',
        bibleReading: '',
        bibleReader: '',
        bibleReader2: '',
        ministry: '',
        living: '',
        congStudy: '',
        studyReader: '',
        closingPrayer: '',
        publicTalk: '',
        watchtower: '',
        myAssignment: '',
        link: 'https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&docid=202026407'
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        profile: { ...defaultState().profile, ...(parsed.profile || {}) },
        months: parsed.months || {},
        maps: Array.isArray(parsed.maps) ? parsed.maps.filter(m => !m.linkedTerrId) : [],
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        returnVisits: Array.isArray(parsed.returnVisits) ? parsed.returnVisits : [],
        serviceMeetings: Array.isArray(parsed.serviceMeetings) ? parsed.serviceMeetings : [],
        mutedChats: parsed.mutedChats && typeof parsed.mutedChats === 'object' ? parsed.mutedChats : {},
        schedule: { ...defaultState().schedule, ...(parsed.schedule || {}) },
        program: { ...defaultState().program, ...(parsed.program || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let cloudSyncTimer = null;
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (window.CloudSync && window.CloudSync.getUser()) {
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(() => {
        window.CloudSync.syncUserToCloud(state).catch(() => {});
      }, 1200);
    }
  }

  function loadTimer() {
    try {
      const raw = localStorage.getItem(TIMER_KEY);
      if (!raw) return { running: false, startTime: null, accumulatedMs: 0 };
      return JSON.parse(raw);
    } catch {
      return { running: false, startTime: null, accumulatedMs: 0 };
    }
  }

  function saveTimer() {
    localStorage.setItem(TIMER_KEY, JSON.stringify(timerState));
  }

  function monthKey(y = currentYear, m = currentMonth) {
    return `${y}-${String(m + 1).padStart(2, '0')}`;
  }

  function getMonthData(key = monthKey()) {
    if (!state.months[key]) {
      state.months[key] = {
        entries: [],
        studies: 0,
        participated: false,
        comment: '',
        sent: false
      };
    }
    return state.months[key];
  }

  function getGoalHours() {
    const { role, customGoal } = state.profile;
    if (role === 'custom') return Math.max(1, Number(customGoal) || 20);
    return ROLE_GOALS[role] || 0;
  }

  function formatMinutes(totalMin) {
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return `${h} სთ ${String(m).padStart(2, '0')} წთ`;
  }

  function getMonthMinutesByType(key = monthKey()) {
    const mData = getMonthData(key);
    let fieldMins = 0;
    let creditMins = 0;
    for (const e of mData.entries) {
      const mins = Number(e.minutes) || 0;
      if (e.type === 'credit') creditMins += mins;
      else fieldMins += mins;
    }
    return { fieldMins, creditMins, totalMins: fieldMins + creditMins };
  }

  function getMonthTotalMinutes(key = monthKey()) {
    return getMonthMinutesByType(key).totalMins;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.add('hidden'), 2600);
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle('dark', Boolean(state.profile.darkMode));
    els.themeToggleBtn.textContent = state.profile.darkMode ? '☀️' : '🌙';
  }

  // Navigation
  function switchTab(tabId) {
    document.body.classList.toggle('fg-wide-mode', tabId === 'home' && els.personalMyGroupPanel && !els.personalMyGroupPanel.classList.contains('hidden'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    const btn = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
    if (btn) btn.classList.add('active');
    if (tabId === 'tab-settings') renderReport();
    if (tabId === 'tab-home') {
      renderNotes();
      renderReturnVisits();
    }
    if (tabId === 'tab-maps') renderMaps();
  }

  // Render All
  function render() {
    applyTheme();
    const key = monthKey();
    const mData = getMonthData(key);
    const { fieldMins, creditMins, totalMins } = getMonthMinutesByType(key);
    const goalHours = getGoalHours();

    els.userRoleBadge.textContent = ROLE_LABELS[state.profile.role] || 'მაუწყებელი';
    els.greetingName.textContent = state.profile.name
      ? `გამარჯობა, ${state.profile.name}!`
      : 'მიმდინარე თვე';

    els.totalHoursDisplay.textContent = formatMinutes(totalMins);
    els.heroFieldHours.textContent = formatMinutes(fieldMins);
    els.heroCreditHours.textContent = formatMinutes(creditMins);
    els.quickHoursDisplay.textContent = (fieldMins % 60 === 0)
      ? `${fieldMins / 60}`
      : `${(fieldMins / 60).toFixed(1)}`;
    els.quickCreditDisplay.textContent = (creditMins % 60 === 0)
      ? `${creditMins / 60}`
      : `${(creditMins / 60).toFixed(1)}`;

    if (goalHours > 0) {
      els.progressRingWrap.classList.remove('hidden');
      els.participatedBox.classList.add('hidden');
      const goalMin = goalHours * 60;
      const pct = Math.min(100, Math.round((totalMins / goalMin) * 100));
      const circumference = 2 * Math.PI * 35; // 219.91
      els.progressRingCircle.style.strokeDashoffset = circumference - (pct / 100) * circumference;
      els.progressPctText.textContent = `${pct}%`;

      const remaining = Math.max(0, goalMin - totalMins);
      els.heroRemainingLabel.textContent = `🎯 დარჩა (${goalHours} სთ)`;
      els.heroRemainingHours.textContent = remaining === 0 ? 'შესრულდა 🎉' : formatMinutes(remaining);
      els.heroRemainingBox.classList.toggle('done', remaining === 0);

      els.goalStatusText.textContent = remaining === 0
        ? `მიზანი (${goalHours} სთ) შესრულებულია 🎉`
        : `ჯამი: ${formatMinutes(totalMins)} / ${goalHours} სთ`;

      // Daily Pace Calculation
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
      const dailyTargetMins = Math.round(goalMin / daysInMonth);
      const today = new Date();
      let elapsedDays = daysInMonth;
      if (currentYear === today.getFullYear() && currentMonth === today.getMonth()) {
        elapsedDays = today.getDate();
      } else if (currentYear > today.getFullYear() || (currentYear === today.getFullYear() && currentMonth > today.getMonth())) {
        elapsedDays = 0;
      }

      const expectedByNowMins = Math.round((goalMin / daysInMonth) * elapsedDays);
      const diffMins = totalMins - expectedByNowMins;

      els.paceBanner.classList.remove('hidden', 'pace-behind', 'pace-ontrack', 'pace-ahead');
      if (elapsedDays === 0) {
        els.paceBanner.classList.add('pace-ontrack');
        els.paceMessage.textContent = `მომავალი თვის გეგმა: ${goalHours} სთ`;
      } else if (diffMins < -15) {
        els.paceBanner.classList.add('pace-behind');
        els.paceMessage.textContent = `ჩამორჩენა: ${formatMinutes(Math.abs(diffMins))} — ნუ გეშინია! იეჰოვას დახმარებით აუცილებლად შეძლებ გეგმის შესრულებას, რადგან იეჰოვა ძალიან გიყვარს ❤️`;
      } else if (diffMins > 15) {
        els.paceBanner.classList.add('pace-ahead');
        els.paceMessage.textContent = `საუკეთესო ხარ ძვირფასო ქადაგებაში! (+${formatMinutes(diffMins)}) 🌟`;
      } else {
        els.paceBanner.classList.add('pace-ontrack');
        els.paceMessage.textContent = `ყოჩაღ! ზუსტად მიყვები გეგმას 👍`;
      }

      const remainingDays = Math.max(1, daysInMonth - elapsedDays + 1);
      const neededPerDay = remaining === 0 ? 0 : Math.ceil(remaining / remainingDays);
      els.paceDailyInfo.textContent = remaining === 0
        ? `დღიური ნორმა იყო ${formatMinutes(dailyTargetMins)} • თვე შესრულებულია`
        : `დღეში საშუალოდ: ${formatMinutes(dailyTargetMins)} • დარჩენილ დღეებში: ${formatMinutes(neededPerDay)}/დღე`;
    } else {
      els.progressRingWrap.classList.add('hidden');
      els.paceBanner.classList.add('hidden');
      els.participatedBox.classList.remove('hidden');
      const autoParticipated = totalMins > 0 || mData.participated;
      els.participatedCheckbox.checked = autoParticipated;
      els.heroRemainingLabel.textContent = '📊 ჯამი';
      els.heroRemainingHours.textContent = formatMinutes(totalMins);
      els.heroRemainingBox.classList.toggle('done', autoParticipated);

      els.goalStatusText.textContent = autoParticipated
        ? 'მონაწილეობა მონიშნულია ✓'
        : 'ჩაწერეთ საათები ან მონიშნეთ მონაწილეობა';
    }

    els.studiesCountDisplay.textContent = mData.studies || 0;

    renderNotes();
    renderReturnVisits();
    renderServiceMeetings();
    renderMaps();
    renderProgram();
    renderReport();
    renderSettings();
    renderTimerUI();
  }

  let selectedNoteColor = 'default';
  let notePendingImg = '';

  function setNoteImgUI(dataUrl) {
    notePendingImg = dataUrl || '';
    if (!els.noteImgPreview || !els.noteImgClearBtn) return;
    if (notePendingImg) {
      els.noteImgPreview.src = notePendingImg;
      els.noteImgPreview.classList.remove('hidden');
      els.noteImgClearBtn.classList.remove('hidden');
    } else {
      els.noteImgPreview.src = '';
      els.noteImgPreview.classList.add('hidden');
      els.noteImgClearBtn.classList.add('hidden');
    }
  }

  if (els.noteImgInput) {
    els.noteImgInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        setNoteImgUI(await compressMapImage(file));
        showToast('ფოტო ჩაჯდა ✓');
      } catch {
        showToast('ფოტოს ჩატვირთვა ვერ მოხერხდა');
      }
      e.target.value = '';
    });
  }

  if (els.noteImgClearBtn) {
    els.noteImgClearBtn.addEventListener('click', () => setNoteImgUI(''));
  }

  function setNoteColorUI(color) {
    selectedNoteColor = color || 'default';
    els.noteColorPicker.querySelectorAll('.color-dot').forEach(dot => {
      dot.classList.toggle('active', dot.dataset.color === selectedNoteColor);
    });
  }

  els.noteColorPicker.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => setNoteColorUI(dot.dataset.color));
  });

  function renderNotes() {
    const notes = [...(state.notes || [])].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
    if (notes.length === 0) {
      els.notesList.innerHTML = `
        <div class="empty-state">
          <p>რვეული ჯერ ცარიელია.</p>
          <p class="muted-small" style="margin-top:6px;">დააჭირეთ „+ ახალი“-ს და ჩაიწერეთ მნიშვნელოვანი ინფორმაცია.</p>
        </div>`;
      return;
    }

    els.notesList.innerHTML = notes.map(n => {
      const d = new Date(n.updatedAt || Date.now());
      const dateStr = `${d.getDate()} ${MONTHS_KA[d.getMonth()]}`;
      const preview = n.content ? `<div class="note-card-preview">${escapeHtml(n.content)}</div>` : '';
      const imgHtml = n.image
        ? `<img class="announcement-img" style="max-height:150px;" src="${n.image}" data-note-img-id="${n.id}" alt="ჩანაწერის ფოტო">`
        : '';
      const colorClass = n.color && n.color !== 'default' ? `color-${n.color}` : '';
      const pinClass = n.pinned ? 'pinned' : '';
      return `
        <div class="note-card ${colorClass}" data-note-id="${n.id}">
          <div class="note-card-head">
            <div class="note-card-title">${n.pinned ? '📌 ' : ''}${escapeHtml(n.title)}</div>
            <div class="note-card-actions">
              <span class="note-card-date">${dateStr}</span>
              <button class="pin-btn ${pinClass}" type="button" data-pin-id="${n.id}" title="ჩამაგრება">📌</button>
            </div>
          </div>
          ${preview}
          ${imgHtml}
        </div>`;
    }).join('');

    els.notesList.querySelectorAll('[data-note-img-id]').forEach(img => {
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        const n = (state.notes || []).find(x => x.id === img.dataset.noteImgId);
        if (n && n.image) openImageViewer(n.title, [n.image], 0);
      });
    });

    els.notesList.querySelectorAll('.note-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-pin-id]') || e.target.closest('[data-note-img-id]')) return;
        openNoteModal(card.dataset.noteId);
      });
    });

    els.notesList.querySelectorAll('[data-pin-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const n = (state.notes || []).find(x => x.id === btn.dataset.pinId);
        if (!n) return;
        n.pinned = !n.pinned;
        saveState();
        renderNotes();
      });
    });
  }

  function openNoteModal(editId = null) {
    if (editId) {
      const n = (state.notes || []).find(x => x.id === editId);
      if (!n) return;
      els.noteModalTitle.textContent = 'ჩანაწერის რედაქტირება';
      els.noteIdInput.value = n.id;
      els.noteTitleInput.value = n.title;
      els.noteContentInput.value = n.content || '';
      setNoteColorUI(n.color || 'default');
      setNoteImgUI(n.image || '');
      els.notePinnedCheckbox.checked = Boolean(n.pinned);
      els.deleteNoteBtn.classList.remove('hidden');
    } else {
      els.noteModalTitle.textContent = 'ახალი ჩანაწერი';
      els.noteIdInput.value = '';
      els.noteTitleInput.value = '';
      els.noteContentInput.value = '';
      setNoteColorUI('default');
      setNoteImgUI('');
      els.notePinnedCheckbox.checked = false;
      els.deleteNoteBtn.classList.add('hidden');
    }
    els.noteModal.classList.remove('hidden');
  }

  function closeNoteModal() {
    els.noteModal.classList.add('hidden');
  }

  els.addNoteBtn.addEventListener('click', () => openNoteModal());
  els.closeNoteModalBtn.addEventListener('click', closeNoteModal);
  els.noteModal.addEventListener('click', (e) => {
    if (e.target === els.noteModal) closeNoteModal();
  });

  els.noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = els.noteIdInput.value;
    const title = els.noteTitleInput.value.trim();
    const content = els.noteContentInput.value.trim();
    const pinned = els.notePinnedCheckbox.checked;
    const color = selectedNoteColor;
    if (!title) return;

    if (!Array.isArray(state.notes)) state.notes = [];
    if (id) {
      const idx = state.notes.findIndex(x => x.id === id);
      if (idx !== -1) {
        state.notes[idx] = { id, title, content, image: notePendingImg, color, pinned, updatedAt: Date.now() };
      }
    } else {
      state.notes.unshift({ id: String(Date.now()), title, content, image: notePendingImg, color, pinned, updatedAt: Date.now() });
    }
    saveState();
    closeNoteModal();
    renderNotes();
    showToast('ჩანაწერი შენახულია 📝');
  });

  els.deleteNoteBtn.addEventListener('click', () => {
    const id = els.noteIdInput.value;
    if (!id) return;
    state.notes = (state.notes || []).filter(x => x.id !== id);
    saveState();
    closeNoteModal();
    renderNotes();
    showToast('ჩანაწერი წაიშალა');
  });

  // Personal Space switcher (📖 ბიბლია | ⏱️ მსახურება | 📝 ჩანაწერები | 👥 ჩემი ჯგუფები)
  const FG_STORAGE_KEY = 'chemi_msaxureba_field_groups_v1';
  const FG_SEED_VER_KEY = 'chemi_msaxureba_field_groups_seed_ver';
  const FG_MONTH_SHORT = ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ', 'სექ', 'ოქტ', 'ნოე', 'დეკ'];
  const FG_SERVICE_MONTH_ORDER = [8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7]; // Sep (8) -> Aug (7)
  let fieldGroups = [];
  let fgActiveGroupId = 'ALL'; // 'ALL' or 'group-1' .. 'group-7'
  let fgEditMode = false;
  let fgShowOnlyMissing = false;
  let fgYear = currentYear;
  let fgMonth = currentMonth; // 0..11
  let fgUnsubscribe = null;
  let fgCloudLoaded = false;
  let fgEditingGroupId = null;
  let fgAutoSaveTimers = {};
  let fgDirtyIds = new Set();

  function fgServiceYearStart(y = fgYear, m = fgMonth) {
    // Sep-Dec belong to service year starting in y; Jan-Aug belong to service year starting in y - 1
    return m >= 8 ? y : y - 1;
  }

  function fgMonthKey(y = fgYear, m = fgMonth) {
    return `${y}-${String(m + 1).padStart(2, '0')}`;
  }

  function cloneSeedGroups() {
    const seed = Array.isArray(window.FIELD_GROUPS_SEED) ? window.FIELD_GROUPS_SEED : [];
    return JSON.parse(JSON.stringify(seed));
  }

  function mergeMissingSeedMonthsIntoGroups(existing) {
    const seedVer = Number(window.FIELD_GROUPS_SEED_VERSION) || 1;
    const storedVer = Number(localStorage.getItem(FG_SEED_VER_KEY) || 0);
    if (storedVer >= seedVer) return false;
    const seeds = cloneSeedGroups();
    let changed = false;
    for (const sg of seeds) {
      const target = existing.find(g => g.id === sg.id);
      if (!target) {
        existing.push(sg);
        changed = true;
        continue;
      }
      if (!Array.isArray(target.members)) target.members = [];
      for (const sm of (sg.members || [])) {
        if (!target.members.some(m => m.id === sm.id || m.name === sm.name)) {
          target.members.push(sm);
          changed = true;
        }
      }
      if (!target.entriesByMonth) target.entriesByMonth = {};
      for (const [mk, mv] of Object.entries(sg.entriesByMonth || {})) {
        if (!target.entriesByMonth[mk] || Object.keys(target.entriesByMonth[mk]).length === 0) {
          target.entriesByMonth[mk] = mv;
          changed = true;
        }
      }
    }
    try { localStorage.setItem(FG_SEED_VER_KEY, String(seedVer)); } catch {}
    return changed;
  }

  function loadFieldGroupsLocal() {
    try {
      const raw = localStorage.getItem(FG_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          fieldGroups = parsed;
          if (mergeMissingSeedMonthsIntoGroups(fieldGroups)) {
            sortFieldGroups();
            saveFieldGroupsLocal();
          }
          return;
        }
      }
    } catch {}
    fieldGroups = cloneSeedGroups();
    try { localStorage.setItem(FG_SEED_VER_KEY, String(Number(window.FIELD_GROUPS_SEED_VERSION) || 1)); } catch {}
    saveFieldGroupsLocal();
  }

  function saveFieldGroupsLocal() {
    try {
      localStorage.setItem(FG_STORAGE_KEY, JSON.stringify(fieldGroups));
    } catch {}
  }

  function isFieldGroupsAdmin() {
    if (!window.CloudSync) return false;
    // STRICT ISOLATION: Only Super Admin or Congregation Head Admin (isCongAdmin)
    // can manage ALL 7 groups and assign overseers.
    return Boolean(window.CloudSync.isSuperAdmin() || window.CloudSync.isCongAdmin());
  }

  function canViewAllFieldGroups() {
    if (!window.CloudSync) return false;
    return isFieldGroupsAdmin() || Boolean(window.CloudSync.hasAdminPerm && window.CloudSync.hasAdminPerm('allGroups'));
  }

  function getUserEmailLower() {
    const u = window.CloudSync && window.CloudSync.getUser ? window.CloudSync.getUser() : null;
    return u && u.email ? String(u.email).trim().toLowerCase() : '';
  }

  function isOverseerOfGroup(g) {
    const em = getUserEmailLower();
    if (!em || !g) return false;
    return String(g.overseerEmail || '').trim().toLowerCase() === em;
  }

  function isAssistantOfGroup(g) {
    const em = getUserEmailLower();
    if (!em || !g || !Array.isArray(g.assistantEmails)) return false;
    return g.assistantEmails.some(e => String(e || '').trim().toLowerCase() === em);
  }

  function canManageAssistantsOfGroup(g) {
    return isFieldGroupsAdmin() || isOverseerOfGroup(g);
  }

  function getVisibleFieldGroups() {
    if (canViewAllFieldGroups()) return fieldGroups;
    const em = getUserEmailLower();
    if (!em) return [];
    return fieldGroups.filter(g => isOverseerOfGroup(g) || isAssistantOfGroup(g));
  }

  function canAccessFieldGroupsTab() {
    return canViewAllFieldGroups() || getVisibleFieldGroups().length > 0;
  }

  function sortFieldGroups() {
    fieldGroups.sort((a, b) => (Number(a.number) || 99) - (Number(b.number) || 99) || String(a.name || '').localeCompare(String(b.name || ''), 'ka'));
  }

  function parseNumericHours(val) {
    const s = String(val ?? '').trim().replace(',', '.');
    if (!s) return 0;
    if (/^[იiIyY✓✔+]+$/i.test(s)) return 0;
    const n = parseFloat(s);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  function isParticipatedFlag(val) {
    const s = String(val ?? '').trim();
    if (!s) return false;
    if (/^[იiIyY✓✔+]+$/i.test(s)) return true;
    return parseNumericHours(s) > 0;
  }

  function isInactiveEntry(entry) {
    const note = String((entry && entry.note) || '').trim();
    return /არააქტიურ/i.test(note);
  }

  function calcGroupMonthStats(group, mKey = fgMonthKey()) {
    const members = Array.isArray(group.members) ? group.members : [];
    const entries = (group.entriesByMonth && group.entriesByMonth[mKey]) ? group.entriesByMonth[mKey] : {};
    let hours = 0;
    let studies = 0;
    let pioneers = 0;
    let pioneerHours = 0;
    let participated = 0;
    let onlyYCount = 0;
    let inactiveCount = 0;
    let filled = 0;
    for (const m of members) {
      const e = entries[m.id] || {};
      const hStr = String(e.hours ?? '').trim();
      const h = parseNumericHours(hStr);
      const st = parseInt(String(e.studies ?? '').trim(), 10) || 0;
      const isPio = /პიონერ/i.test(String(m.role || ''));
      const isYOnly = /^[იiIyY✓✔+]+$/i.test(hStr);
      const did = isYOnly || h > 0;
      if (isPio) {
        pioneers++;
        pioneerHours += h;
      }
      if (isYOnly) onlyYCount++;
      if (!did && isInactiveEntry(e)) inactiveCount++;
      if (did) participated++;
      if (did || st > 0 || String(e.note || '').trim()) filled++;
      hours += h;
      studies += st;
    }
    return {
      totalMembers: members.length,
      hours: Math.round(hours * 100) / 100,
      studies,
      pioneers,
      pioneerHours: Math.round(pioneerHours * 100) / 100,
      participated,
      onlyYCount,
      inactiveCount,
      filled
    };
  }

  function calcAllGroupsMonthStats(groups, mKey = fgMonthKey()) {
    return groups.reduce((acc, g) => {
      const s = calcGroupMonthStats(g, mKey);
      acc.totalMembers += s.totalMembers;
      acc.hours = Math.round((acc.hours + s.hours) * 100) / 100;
      acc.studies += s.studies;
      acc.pioneers += s.pioneers;
      acc.pioneerHours = Math.round((acc.pioneerHours + s.pioneerHours) * 100) / 100;
      acc.participated += s.participated;
      acc.onlyYCount += s.onlyYCount;
      acc.inactiveCount += s.inactiveCount;
      acc.filled += s.filled;
      return acc;
    }, { totalMembers: 0, hours: 0, studies: 0, pioneers: 0, pioneerHours: 0, participated: 0, onlyYCount: 0, inactiveCount: 0, filled: 0 });
  }

  function formatHoursNum(n) {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return Number.isInteger(v) ? String(v) : v.toFixed(1).replace(/\.0$/, '');
  }

  function renderSummaryCardsHtml(stats) {
    return `
      <div class="fg-stat">
        <span class="fg-stat-val">${formatHoursNum(stats.hours)}</span>
        <span class="fg-stat-lbl">⏱️ სულ საათი</span>
      </div>
      <div class="fg-stat green">
        <span class="fg-stat-val">${stats.studies}</span>
        <span class="fg-stat-lbl">📖 ბიბლ. შესწ.</span>
      </div>
      <div class="fg-stat amber">
        <span class="fg-stat-val">${stats.pioneers}</span>
        <span class="fg-stat-lbl">⭐ პიონერი</span>
      </div>
      <div class="fg-stat teal">
        <span class="fg-stat-val">${stats.onlyYCount || 0}</span>
        <span class="fg-stat-lbl">✍️ „ი“ (იმსახურა)</span>
      </div>
      <div class="fg-stat">
        <span class="fg-stat-val">${stats.participated}/${stats.totalMembers}</span>
        <span class="fg-stat-lbl">✅ ჩაბარებული</span>
      </div>`;
  }

  async function persistFieldGroupToCloud(groupId, showToastMsg = false) {
    const g = fieldGroups.find(x => x.id === groupId);
    if (!g) return;
    saveFieldGroupsLocal();
    if (!window.CloudSync || !window.CloudSync.getUser || !window.CloudSync.getUser()) {
      if (showToastMsg) showToast('ლოკალურად შენახულია ✓');
      return;
    }
    try {
      const saved = await window.CloudSync.saveFieldGroup(g);
      if (saved && saved.docId) g.docId = saved.docId;
      fgDirtyIds.delete(groupId);
      if (showToastMsg) showToast(`„${g.name}“ შენახულია და განახლდა ადმინთან ✓`);
    } catch (err) {
      console.warn('saveFieldGroup failed:', err);
      if (showToastMsg) showToast('ლოკალურად შენახულია (ონლაინ სინქი ვერ მოხერხდა)');
    }
  }

  let fgLocalSaveTimer = null;
  function scheduleFieldGroupSave(groupId) {
    clearTimeout(fgLocalSaveTimer);
    fgLocalSaveTimer = setTimeout(() => {
      saveFieldGroupsLocal();
    }, 250);
    fgDirtyIds.add(groupId);
    clearTimeout(fgAutoSaveTimers[groupId]);
    fgAutoSaveTimers[groupId] = setTimeout(() => {
      persistFieldGroupToCloud(groupId, false);
    }, 900);
  }

  async function initFieldGroupsFromCloud(forceSeed = false) {
    if (fieldGroups.length === 0) loadFieldGroupsLocal();
    if (!window.CloudSync || !window.CloudSync.getUser || !window.CloudSync.getUser()) {
      updateMyGroupBtnVisibility();
      renderMyGroupTable();
      renderAdminFieldGroupsSummary();
      return;
    }
    try {
      const remote = await window.CloudSync.fetchFieldGroups();
      if (remote && remote.length > 0) {
        fieldGroups = remote.map(r => ({
          docId: r.docId,
          id: r.groupId || r.id,
          congId: r.congId,
          number: Number(r.number) || 1,
          name: r.name || 'ჯგუფი',
          fullName: r.fullName || r.name || 'ჯგუფი',
          overseer: r.overseer || '',
          overseerEmail: r.overseerEmail || '',
          assistantEmails: Array.isArray(r.assistantEmails) ? r.assistantEmails : [],
          members: Array.isArray(r.members) ? r.members : [],
          entriesByMonth: (r.entriesByMonth && typeof r.entriesByMonth === 'object') ? r.entriesByMonth : {}
        }));
        sortFieldGroups();
        if (mergeMissingSeedMonthsIntoGroups(fieldGroups) && isFieldGroupsAdmin()) {
          for (const g of fieldGroups) {
            try { await window.CloudSync.saveFieldGroup(g); } catch {}
          }
        }
        saveFieldGroupsLocal();
        fgCloudLoaded = true;
      } else if ((forceSeed || !fgCloudLoaded) && isFieldGroupsAdmin()) {
        // Auto-seed all 7 groups from JGUFEBI into Firestore once!
        const seeds = cloneSeedGroups();
        fieldGroups = seeds;
        sortFieldGroups();
        saveFieldGroupsLocal();
        for (const g of fieldGroups) {
          try {
            const saved = await window.CloudSync.saveFieldGroup(g);
            if (saved && saved.docId) g.docId = saved.docId;
          } catch (e) {
            console.warn('seed saveFieldGroup err:', e);
          }
        }
        fgCloudLoaded = true;
        showToast('7 ჯგუფი დაემატა და სინქრონიზდა ✓');
      }
    } catch (err) {
      console.warn('fetchFieldGroups failed:', err);
    }

    if (fgUnsubscribe) {
      try { fgUnsubscribe(); } catch {}
      fgUnsubscribe = null;
    }
    if (window.CloudSync.subscribeFieldGroups) {
      fgUnsubscribe = window.CloudSync.subscribeFieldGroups((remoteList) => {
        if (!Array.isArray(remoteList) || remoteList.length === 0) return;
        // Preserve any group currently being typed locally
        const byId = new Map(fieldGroups.map(g => [g.id, g]));
        const next = remoteList.map(r => {
          const gid = r.groupId || r.id;
          if (fgDirtyIds.has(gid) && byId.has(gid)) return byId.get(gid);
          return {
            docId: r.docId,
            id: gid,
            congId: r.congId,
            number: Number(r.number) || 1,
            name: r.name || 'ჯგუფი',
            fullName: r.fullName || r.name || 'ჯგუფი',
            overseer: r.overseer || '',
            overseerEmail: r.overseerEmail || '',
            assistantEmails: Array.isArray(r.assistantEmails) ? r.assistantEmails : [],
            members: Array.isArray(r.members) ? r.members : [],
            entriesByMonth: (r.entriesByMonth && typeof r.entriesByMonth === 'object') ? r.entriesByMonth : {}
          };
        });
        fieldGroups = next;
        sortFieldGroups();
        saveFieldGroupsLocal();
        updateMyGroupBtnVisibility();
        if (els.personalMyGroupPanel && !els.personalMyGroupPanel.classList.contains('hidden')) {
          // Don't blow away focus if user is actively typing in an input
          const ae = document.activeElement;
          const typingInside = ae && els.myGroupExcelWrap && els.myGroupExcelWrap.contains(ae);
          if (!typingInside) renderMyGroupTable();
          else updateFieldGroupSummaryOnly();
        }
        renderAdminFieldGroupsSummary();
      });
    }

    updateMyGroupBtnVisibility();
    if (els.personalMyGroupPanel && !els.personalMyGroupPanel.classList.contains('hidden')) {
      renderMyGroupTable();
    }
    renderAdminFieldGroupsSummary();
  }

  function getSummaryTargetGroups(visible) {
    if (fgActiveGroupId !== 'ALL') {
      const one = visible.find(x => x.id === fgActiveGroupId);
      if (one) return [one];
    }
    return visible;
  }

  function updateFieldGroupSummaryOnly() {
    const mKey = fgMonthKey();
    const visible = getVisibleFieldGroups();
    if (els.fgGlobalSummary) {
      els.fgGlobalSummary.innerHTML = renderSummaryCardsHtml(calcAllGroupsMonthStats(getSummaryTargetGroups(visible), mKey));
    }
    if (fgActiveGroupId !== 'ALL') {
      const g = visible.find(x => x.id === fgActiveGroupId);
      if (g) {
        const s = calcGroupMonthStats(g, mKey);
        const hCell = document.getElementById('fgSumHours');
        const stCell = document.getElementById('fgSumStudies');
        const pCell = document.getElementById('fgSumPart');
        if (hCell) hCell.textContent = formatHoursNum(s.hours);
        if (stCell) stCell.textContent = String(s.studies);
        if (pCell) pCell.textContent = `ი: ${s.onlyYCount || 0} • მონაწ.: ${s.participated}/${s.totalMembers}`;
        const thPart = document.getElementById('fgHeadPart');
        const thHoursY = document.getElementById('fgHeadHoursY');
        const thStudies = document.getElementById('fgHeadStudies');
        const thPio = document.getElementById('fgHeadPio');
        if (thPart) thPart.textContent = `✅ ჩაბ.: ${s.participated}/${s.totalMembers}`;
        if (thHoursY) thHoursY.textContent = `${formatHoursNum(s.hours)} / ${s.onlyYCount || 0}`;
        if (thStudies) thStudies.textContent = String(s.studies);
        if (thPio) thPio.textContent = `⭐ ${s.pioneers}`;
        if (els.myGroupCountLabel) {
          els.myGroupCountLabel.textContent = `შევსებულია: ${s.participated} / ${s.totalMembers} • საათი: ${formatHoursNum(s.hours)} • ი: ${s.onlyYCount || 0} • შესწ.: ${s.studies}`;
        }
      }
    }
    renderAdminFieldGroupsSummary();
  }

  function renderAdminFieldGroupsSummary() {
    if (!els.adminFieldGroupsBox || !els.adminFieldGroupsSummary || !els.adminFieldGroupsList) return;
    if (!canViewAllFieldGroups()) {
      els.adminFieldGroupsBox.classList.add('hidden');
      return;
    }
    els.adminFieldGroupsBox.classList.remove('hidden');
    if (fieldGroups.length === 0) loadFieldGroupsLocal();
    const mKey = monthKey();
    const allStats = calcAllGroupsMonthStats(fieldGroups, mKey);
    els.adminFieldGroupsSummary.innerHTML = renderSummaryCardsHtml(allStats);
    els.adminFieldGroupsList.innerHTML = fieldGroups.map(g => {
      const s = calcGroupMonthStats(g, mKey);
      return `
        <div class="fg-overview-card" data-admin-open-fg="${escapeHtml(g.id)}">
          <div>
            <div class="fg-overview-name">${g.number}. ${escapeHtml(g.name)}</div>
            <div class="fg-overview-sub">${escapeHtml(g.overseer || '')} • წევრი: ${s.totalMembers} • ჩაბ.: ${s.participated}/${s.totalMembers}</div>
          </div>
          <div class="fg-overview-nums">
            <div>${formatHoursNum(s.hours)} სთ</div>
            <div class="muted-small">${s.studies} შესწ.</div>
          </div>
        </div>`;
    }).join('');
    els.adminFieldGroupsList.querySelectorAll('[data-admin-open-fg]').forEach(el => {
      el.addEventListener('click', () => {
        if (els.adminModal) els.adminModal.classList.add('hidden');
        fgYear = currentYear;
        fgMonth = currentMonth;
        fgActiveGroupId = el.dataset.adminOpenFg;
        switchTab('home');
        setPersonalViewMode('group');
      });
    });
  }

  if (els.adminOpenFieldGroupsBtn) {
    els.adminOpenFieldGroupsBtn.addEventListener('click', () => {
      if (els.adminModal) els.adminModal.classList.add('hidden');
      fgYear = currentYear;
      fgMonth = currentMonth;
      fgActiveGroupId = 'ALL';
      switchTab('home');
      setPersonalViewMode('group');
    });
  }

  let fgFullAccessUsers = [];
  let fgFullAccessLoaded = false;

  async function refreshFgFullAccessPanel(force = false) {
    if (!els.fgAccessPanel) return;
    els.fgAccessPanel.classList.add('hidden');
    els.fgAccessPanel.innerHTML = '';
    return;
  }

  function renderGroupSumHeadRowHtml(s) {
    return `
      <tr class="fg-sum-head-row">
        <th id="fgHeadPart" colspan="2" style="text-align:left;">✅ ჩაბ.: ${s.participated}/${s.totalMembers}</th>
        <th id="fgHeadHoursY" style="text-align:center;">${formatHoursNum(s.hours)} / ${s.onlyYCount || 0}</th>
        <th id="fgHeadStudies" style="text-align:center;">${s.studies}</th>
        <th id="fgHeadPio" style="text-align:center;">⭐ ${s.pioneers}</th>
        <th style="text-align:center;">${escapeHtml(MONTHS_KA[fgMonth])}</th>
      </tr>`;
  }

  function formatAssistantDisplay(em) {
    const clean = String(em || '').trim().toLowerCase();
    if (!clean) return '';
    const hit = (fgKnownDirectoryUsers || []).find(u => u.email === clean);
    return (hit && hit.name) ? `${hit.name} (${clean})` : clean;
  }

  function renderMyGroupTable() {
    if (!els.myGroupExcelWrap) return;
    if (fieldGroups.length === 0) loadFieldGroupsLocal();

    const admin = isFieldGroupsAdmin();
    const canSeeAll = canViewAllFieldGroups();
    if (fgKnownDirectoryUsers.length === 0 && window.CloudSync && window.CloudSync.getUser && window.CloudSync.getUser()) {
      loadFgMemberEmailSuggestions().then(() => {
        const curG = fieldGroups.find(x => x.id === fgActiveGroupId);
        if (curG && els.fgActiveGroupMeta) {
          const em = curG.overseerEmail ? ` • 🔒 ${curG.overseerEmail}` : (admin ? ' • ⚠️ ელფოსტა არ არის მიბმული' : '');
          const al = Array.isArray(curG.assistantEmails) ? curG.assistantEmails.filter(Boolean) : [];
          const at = al.length > 0 ? ` • დამხმარე: ${al.map(formatAssistantDisplay).join(', ')}` : '';
          els.fgActiveGroupMeta.textContent = `ზედამხედველი: ${curG.overseer || '—'}${em}${at}`;
        }
      });
    }
    refreshFgFullAccessPanel();
    const visible = getVisibleFieldGroups();
    const mKey = fgMonthKey();

    if (els.fgMissingToggleBtn) {
      els.fgMissingToggleBtn.classList.toggle('active', fgShowOnlyMissing);
    }
    if (els.fgExportJsonBtn) els.fgExportJsonBtn.classList.toggle('hidden', !admin);
    if (els.fgImportJsonBtn) els.fgImportJsonBtn.classList.toggle('hidden', !admin);

    const syStart = fgServiceYearStart(fgYear, fgMonth);
    if (els.fgMonthLabel) {
      els.fgMonthLabel.textContent = `${MONTHS_KA[fgMonth]} ${fgYear} (${syStart}–${syStart + 1})`;
    }
    if (els.fgMonthStrip) {
      const nowKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`;
      els.fgMonthStrip.innerHTML = FG_SERVICE_MONTH_ORDER.map(mo => {
        const yr = mo >= 8 ? syStart : syStart + 1;
        const mk = fgMonthKey(yr, mo);
        const st = calcAllGroupsMonthStats(visible, mk);
        const hasData = st.participated > 0 || st.hours > 0 || st.studies > 0;
        const isCurrent = mk === nowKey;
        const isActive = mo === fgMonth && yr === fgYear;
        const dot = hasData
          ? '<span class="fg-m-dot red"></span>'
          : (isCurrent ? '<span class="fg-m-dot green"></span>' : '');
        const cls = ['fg-month-pill'];
        if (isActive) cls.push('active');
        else if (isCurrent) cls.push('is-current');
        else if (hasData) cls.push('has-data');
        return `<button type="button" class="${cls.join(' ')}" data-fg-month="${mo}" data-fg-year="${yr}">${dot}${FG_MONTH_SHORT[mo]}</button>`;
      }).join('');
    }
    if (els.fgAddGroupBtn) els.fgAddGroupBtn.classList.toggle('hidden', !admin);
    if (els.fgToggleEditNamesBtn) {
      els.fgToggleEditNamesBtn.classList.toggle('active', fgEditMode);
      els.fgToggleEditNamesBtn.textContent = fgEditMode ? '✅ მზადაა' : '✏️ რედაქტირება';
      els.fgToggleEditNamesBtn.classList.toggle('hidden', !admin && visible.length === 0);
    }

    // Ensure valid active selection
    if (!canSeeAll && visible.length > 0 && (fgActiveGroupId === 'ALL' || !visible.some(g => g.id === fgActiveGroupId))) {
      fgActiveGroupId = visible[0].id;
    } else if (canSeeAll && fgActiveGroupId !== 'ALL' && !visible.some(g => g.id === fgActiveGroupId)) {
      fgActiveGroupId = 'ALL';
    }

    // Top summary banner: ALL groups when "ყველა" is active, ONLY the selected group otherwise
    const globalStats = calcAllGroupsMonthStats(visible, mKey);
    const activeSummaryStats = calcAllGroupsMonthStats(getSummaryTargetGroups(visible), mKey);
    if (els.fgGlobalSummary) {
      els.fgGlobalSummary.innerHTML = renderSummaryCardsHtml(activeSummaryStats);
    }

    // Group tabs bar (hidden when a non-admin overseer only has 1 assigned group)
    if (els.fgMissingToggleBtn) {
    els.fgMissingToggleBtn.addEventListener('click', () => {
      fgShowOnlyMissing = !fgShowOnlyMissing;
      renderMyGroupTable();
    });
  }

  // Service Year Summary Modal (სამსახურებრივი წლის შეჯამება: სექ → აგვ)
  function openFgYearSummaryModal() {
    if (!els.fgYearSummaryModal || !els.fgYearSummaryBody) return;
    const visible = getVisibleFieldGroups();
    const targets = getSummaryTargetGroups(visible);
    const syStart = fgServiceYearStart(fgYear, fgMonth);
    const scopeLabel = (fgActiveGroupId === 'ALL' || targets.length > 1)
      ? `ყველა ჯგუფი (${targets.length})`
      : (targets[0] ? (targets[0].fullName || targets[0].name) : '');

    if (els.fgYearSummaryTitle) {
      els.fgYearSummaryTitle.textContent = `📊 წლიური (${syStart}–${syStart + 1}) — ${scopeLabel}`;
    }

    let totH = 0, totY = 0, totSt = 0, totPart = 0, activeMonths = 0;
    const rowsHtml = FG_SERVICE_MONTH_ORDER.map(mo => {
      const yr = mo >= 8 ? syStart : syStart + 1;
      const mk = fgMonthKey(yr, mo);
      const st = calcAllGroupsMonthStats(targets, mk);
      const hasAny = st.hours > 0 || st.studies > 0 || st.participated > 0;
      if (hasAny) {
        activeMonths++;
        totH += st.hours;
        totY += st.onlyYCount || 0;
        totSt += st.studies;
        totPart += st.participated;
      }
      return `
        <tr>
          <td class="fg-cell-name">${MONTHS_KA[mo]} ${yr}</td>
          <td style="text-align:center; font-weight:700;">${hasAny ? formatHoursNum(st.hours) : '—'}</td>
          <td style="text-align:center;">${hasAny ? (st.onlyYCount || 0) : '—'}</td>
          <td style="text-align:center;">${hasAny ? st.studies : '—'}</td>
          <td style="text-align:center;">${hasAny ? `${st.participated}/${st.totalMembers}` : '—'}</td>
        </tr>`;
    }).join('');

    els.fgYearSummaryBody.innerHTML = `
      <table class="excel-group-table fg-table" style="min-width:340px;">
        <thead>
          <tr><th>თვე</th><th>საათი</th><th>„ი“</th><th>შესწ.</th><th>ჩაბარებული</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
        <tfoot>
          <tr>
            <td>ჯამი</td>
            <td style="text-align:center;">${formatHoursNum(totH)}</td>
            <td style="text-align:center;">${totY}</td>
            <td style="text-align:center;">${totSt}</td>
            <td style="text-align:center;">${totPart}</td>
          </tr>
        </tfoot>
      </table>`;

    if (els.fgYearSummaryAvg) {
      if (activeMonths > 0) {
        els.fgYearSummaryAvg.textContent = `საშუალო თვეში (${activeMonths} თვე): ${formatHoursNum(totH / activeMonths)} სთ • „ი“: ${(totY / activeMonths).toFixed(1)} • შესწ.: ${(totSt / activeMonths).toFixed(1)}`;
      } else {
        els.fgYearSummaryAvg.textContent = 'ამ სამსახურებრივ წელში მონაცემები ჯერ არ არის.';
      }
    }
    els.fgYearSummaryModal.classList.remove('hidden');
  }

  if (els.fgYearSummaryBtn) els.fgYearSummaryBtn.addEventListener('click', openFgYearSummaryModal);
  if (els.closeFgYearSummaryBtn) els.closeFgYearSummaryBtn.addEventListener('click', () => {
    if (els.fgYearSummaryModal) els.fgYearSummaryModal.classList.add('hidden');
  });

  // JSON Backup & Restore for all 7 field groups
  if (els.fgExportJsonBtn) {
    els.fgExportJsonBtn.addEventListener('click', () => {
      if (!isFieldGroupsAdmin()) return;
      const payload = {
        app: 'chemi-msaxureba',
        type: 'field-groups-backup',
        exportedAt: new Date().toISOString(),
        groups: fieldGroups
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jgufebi-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('7 ჯგუფის სარეზერვო ასლი (JSON) ჩამოიტვირთა ✓');
    });
  }
  if (els.fgImportJsonBtn && els.fgImportJsonInput) {
    els.fgImportJsonBtn.addEventListener('click', () => {
      if (!isFieldGroupsAdmin()) return;
      els.fgImportJsonInput.click();
    });
    els.fgImportJsonInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file || !isFieldGroupsAdmin()) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.groups) ? parsed.groups : null);
        if (!list || list.length === 0) {
          showToast('JSON ფაილი არასწორია');
          return;
        }
        if (!confirm(`აღდგეს ${list.length} ჯგუფი სარეზერვო ასლიდან?`)) return;
        fieldGroups = list;
        sortFieldGroups();
        saveFieldGroupsLocal();
        for (const g of fieldGroups) {
          await persistFieldGroupToCloud(g.id, false);
        }
        renderMyGroupTable();
        renderAdminFieldGroupsSummary();
        showToast(`${list.length} ჯგუფი აღდგა და სინქრონიზდა ✓`);
      } catch (err) {
        console.warn('JSON restore failed:', err);
        showToast('აღდგენა ვერ მოხერხდა');
      }
    });
  }

  if (els.fgGroupTabs) {
      if (!canSeeAll && visible.length <= 1) {
        els.fgGroupTabs.classList.add('hidden');
        els.fgGroupTabs.innerHTML = '';
      } else {
        els.fgGroupTabs.classList.remove('hidden');
        const pills = [];
        if (canSeeAll) {
          pills.push(`<button type="button" class="fg-group-pill ${fgActiveGroupId === 'ALL' ? 'active' : ''}" data-fg-tab="ALL">📊 ყველა <span class="fg-pill-cnt">(${visible.length})</span></button>`);
        }
        for (const g of visible) {
          const s = calcGroupMonthStats(g, mKey);
          pills.push(`<button type="button" class="fg-group-pill ${fgActiveGroupId === g.id ? 'active' : ''}" data-fg-tab="${escapeHtml(g.id)}">${g.number}. ${escapeHtml(g.name)} <span class="fg-pill-cnt">${s.participated}/${s.totalMembers}</span></button>`);
        }
        els.fgGroupTabs.innerHTML = pills.join('');
      }
    }

    // Empty state
    if (visible.length === 0) {
      if (els.fgActiveGroupBar) els.fgActiveGroupBar.classList.add('hidden');
      els.myGroupExcelWrap.innerHTML = '<p class="muted-small" style="padding:12px;">ჯგუფი ჯერ არ არის მომაგრებული.</p>';
      if (els.myGroupCountLabel) els.myGroupCountLabel.textContent = '';
      return;
    }

    // ALL GROUPS overview (Admin aggregated view!)
    if (fgActiveGroupId === 'ALL') {
      if (els.fgActiveGroupBar) els.fgActiveGroupBar.classList.add('hidden');

      if (fgShowOnlyMissing) {
        const missingAll = [];
        let inactiveAll = 0;
        for (const g of visible) {
          const gEntries = (g.entriesByMonth && g.entriesByMonth[mKey]) || {};
          for (const m of (g.members || [])) {
            const ent = gEntries[m.id] || {};
            if (isParticipatedFlag(ent.hours)) continue;
            if (isInactiveEntry(ent)) { inactiveAll++; continue; }
            missingAll.push({
              name: m.name,
              role: m.role || '',
              groupId: g.id,
              groupNumber: g.number,
              groupName: g.name
            });
          }
        }
        const msgLines = [
          `⏳ ჩაუბარებელი — ${MONTHS_KA[fgMonth]} ${fgYear} (${missingAll.length}):`,
          ...missingAll.map((x, i) => `${i + 1}. ${x.name} — ${x.groupNumber}-ჯგ. (${x.groupName})`)
        ];
        const shareText = encodeURIComponent(msgLines.join('\n'));
        const bannerHtml = `
          <div class="fg-remind-bar">
            <span>⏳ ჩაუბარებელია: <strong>${missingAll.length}</strong>${inactiveAll ? ` • არააქტ.: ${inactiveAll}` : ''}</span>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-secondary" data-fg-copy-missing-all="1">📋 სიის კოპირება</button>
              <a class="terr-coord-app wa" href="https://wa.me/?text=${shareText}" target="_blank" rel="noopener">WhatsApp</a>
              <a class="terr-coord-app viber" href="viber://forward?text=${shareText}">Viber</a>
            </div>
          </div>`;
        const rowsHtml = missingAll.map((x, idx) => `
          <tr data-fg-open="${escapeHtml(x.groupId)}" style="cursor:pointer;">
            <td class="fg-cell-num">${idx + 1}</td>
            <td class="fg-cell-name">${escapeHtml(x.name)}${x.role ? ` <span class="fg-role-badge">${escapeHtml(x.role)}</span>` : ''}</td>
            <td style="padding:4px 8px; white-space:nowrap;"><span class="fg-month-badge">${x.groupNumber}. ${escapeHtml(x.groupName)}</span></td>
          </tr>`).join('');
        els.myGroupExcelWrap.innerHTML = `${bannerHtml}
          <table class="excel-group-table fg-table" style="min-width:340px;">
            <thead><tr><th>№</th><th>სახელი და გვარი</th><th>ჯგუფი</th></tr></thead>
            <tbody>${rowsHtml || '<tr><td colspan="3" style="text-align:center; padding:14px;" class="muted-small">🎉 7-ვე ჯგუფში ყველამ ჩააბარა!</td></tr>'}</tbody>
          </table>`;
        if (els.myGroupCountLabel) {
          els.myGroupCountLabel.textContent = `ჩაუბარებელია ${missingAll.length} მაუწყებელი (${visible.length} ჯგუფი)`;
        }
        return;
      }

      const cards = visible.map(g => {
        const s = calcGroupMonthStats(g, mKey);
        return `
          <div class="fg-overview-card" data-fg-open="${escapeHtml(g.id)}">
            <div>
              <div class="fg-overview-name">${escapeHtml(g.fullName || `${g.number}-ჯგუფი (${g.name})`)}</div>
              <div class="fg-overview-sub">წევრი: ${s.totalMembers} • პიონერი: ${s.pioneers} • ჩაბარებული: ${s.participated}/${s.totalMembers}</div>
            </div>
            <div class="fg-overview-nums">
              <div>${formatHoursNum(s.hours)} სთ</div>
              <div class="muted-small">📖 ${s.studies}</div>
            </div>
          </div>`;
      }).join('');
      els.myGroupExcelWrap.innerHTML = `<div style="display:flex; flex-direction:column; gap:7px; padding:8px;">${cards}</div>`;
      if (els.myGroupCountLabel) {
        els.myGroupCountLabel.textContent = `სულ ${visible.length} ჯგუფი • ${globalStats.totalMembers} წევრი • ${globalStats.participated} ჩაბარებული • ${formatHoursNum(globalStats.hours)} სთ • ${globalStats.studies} შესწავლა`;
      }
      return;
    }

    // SINGLE GROUP table view
    const group = visible.find(g => g.id === fgActiveGroupId);
    if (!group) return;
    if (!group.entriesByMonth) group.entriesByMonth = {};
    if (!group.entriesByMonth[mKey]) group.entriesByMonth[mKey] = {};
    const entries = group.entriesByMonth[mKey];
    const members = Array.isArray(group.members) ? group.members : [];
    const stats = calcGroupMonthStats(group, mKey);

    if (els.fgActiveGroupBar) {
      els.fgActiveGroupBar.classList.remove('hidden');
      const groupTitleText = group.fullName || `${group.number}-ჯგუფი (${group.name})`;
      const monthTitleText = `${MONTHS_KA[fgMonth]} ${fgYear}`;
      if (els.fgActiveGroupTitle) {
        els.fgActiveGroupTitle.innerHTML = `${escapeHtml(groupTitleText)} <span class="fg-month-badge">📅 ${escapeHtml(monthTitleText)}</span>`;
      }
      if (els.fgActiveGroupMeta) {
        const em = group.overseerEmail ? ` • 🔒 ${group.overseerEmail}` : (admin ? ' • ⚠️ ელფოსტა არ არის მიბმული' : '');
        const asstList = Array.isArray(group.assistantEmails) ? group.assistantEmails.filter(Boolean) : [];
        const asstTxt = asstList.length > 0
          ? ` • დამხმარე: ${asstList.map(formatAssistantDisplay).join(', ')}`
          : '';
        els.fgActiveGroupMeta.textContent = `ზედამხედველი: ${group.overseer || '—'}${em}${asstTxt}`;
      }
      if (els.fgAddOverseerBtn) els.fgAddOverseerBtn.classList.toggle('hidden', !admin);
      if (els.fgManageAssistantsBtn) els.fgManageAssistantsBtn.classList.toggle('hidden', !canManageAssistantsOfGroup(group));
      if (els.fgEditGroupMetaBtn) els.fgEditGroupMetaBtn.classList.toggle('hidden', !admin);
      if (els.fgAddMemberBtn) els.fgAddMemberBtn.classList.toggle('hidden', !admin && !fgEditMode);
    }

    const otherGroupsOptions = (currentGid) => fieldGroups.map(og =>
      `<option value="${escapeHtml(og.id)}" ${og.id === currentGid ? 'selected' : ''}>${og.number}. ${escapeHtml(og.name)}</option>`
    ).join('');

    const displayMembers = fgShowOnlyMissing && !fgEditMode
      ? members.filter(m => {
          const ent = entries[m.id] || {};
          return !isParticipatedFlag(ent.hours) && !isInactiveEntry(ent);
        })
      : members;

    const tbody = displayMembers.map((m, idx) => {
      const e = entries[m.id] || {};
      const hoursVal = String(e.hours ?? '');
      const isY = /^[იiIyY✓✔+]+$/i.test(hoursVal.trim());
      const studiesVal = String(e.studies ?? '');
      const noteVal = String(e.note ?? '');
      const roleVal = String(m.role ?? '');
      const isPio = /პიონერ/i.test(roleVal);

      if (fgEditMode) {
        return `
          <tr data-fg-member-id="${escapeHtml(m.id)}">
            <td class="fg-cell-num">${idx + 1}</td>
            <td class="fg-cell-name">
              <input type="text" class="excel-group-input" data-fg-field="memberName" data-mid="${escapeHtml(m.id)}" value="${escapeHtml(m.name)}" placeholder="სახელი და გვარი">
            </td>
            <td class="fg-cell-role">
              <select class="fg-role-select" data-fg-field="memberRole" data-mid="${escapeHtml(m.id)}">
                <option value="" ${!roleVal ? 'selected' : ''}>მაუწყებელი</option>
                <option value="პიონერი" ${isPio && !/დამხმ/.test(roleVal) ? 'selected' : ''}>პიონერი</option>
                <option value="დამხმ. პიონერი" ${/დამხმ/.test(roleVal) ? 'selected' : ''}>დამხმ. პიონერი</option>
                <option value="უხუცესი" ${/უხუც/.test(roleVal) ? 'selected' : ''}>უხუცესი</option>
                <option value="მომსახურე" ${/მომსახ/.test(roleVal) ? 'selected' : ''}>მომსახურე</option>
              </select>
            </td>
            <td class="fg-cell-note" colspan="2">
              ${admin ? `<select class="fg-move-select" data-fg-move-mid="${escapeHtml(m.id)}" title="სხვა ჯგუფში გადატანა">${otherGroupsOptions(group.id)}</select>` : ''}
            </td>
            <td>
              <div class="fg-edit-actions">
                <button type="button" class="fg-mini-btn" data-fg-up="${idx}" title="ზევით">↑</button>
                <button type="button" class="fg-mini-btn" data-fg-down="${idx}" title="ქვევით">↓</button>
                <button type="button" class="fg-mini-btn danger" data-fg-del="${escapeHtml(m.id)}" title="წაშლა">✕</button>
              </div>
            </td>
          </tr>`;
      }

      return `
        <tr data-fg-member-id="${escapeHtml(m.id)}">
          <td class="fg-cell-num">${idx + 1}</td>
          <td class="fg-cell-name">${escapeHtml(m.name)}</td>
          <td class="fg-cell-hours">
            <div class="fg-hours-wrap">
              <input type="text" inputmode="decimal" class="fg-hours-input" data-fg-field="hours" data-mid="${escapeHtml(m.id)}" value="${escapeHtml(hoursVal)}" placeholder="სთ">
              <button type="button" class="fg-y-btn ${isY ? 'active' : ''}" data-fg-toggle-y="${escapeHtml(m.id)}" title="მონაწილეობა (ი)">ი</button>
            </div>
          </td>
          <td class="fg-cell-studies">
            <input type="number" min="0" inputmode="numeric" class="excel-group-input" style="text-align:center;" data-fg-field="studies" data-mid="${escapeHtml(m.id)}" value="${escapeHtml(studiesVal)}" placeholder="0">
          </td>
          <td class="fg-cell-role" style="text-align:center; padding:2px 4px;">
            ${roleVal ? `<span class="fg-role-badge">${escapeHtml(roleVal)}</span>` : '<span class="muted-small">—</span>'}
          </td>
          <td class="fg-cell-note">
            <input type="text" class="excel-group-input" data-fg-field="note" data-mid="${escapeHtml(m.id)}" value="${escapeHtml(noteVal)}" placeholder="შენიშვნა">
          </td>
        </tr>`;
    }).join('');

    const thead = fgEditMode
      ? `<tr><th>№</th><th>სახელი და გვარი</th><th>პასუხისმგ.</th><th colspan="2">${admin ? 'ჯგუფში გადატანა' : '—'}</th><th>მოქმ.</th></tr>`
      : `${renderGroupSumHeadRowHtml(stats)}<tr><th>№</th><th>სახელი და გვარი</th><th>საათი / ი</th><th>შესწ.</th><th>სტატუსი</th><th>შენიშვნა (${escapeHtml(MONTHS_KA[fgMonth])})</th></tr>`;

    const tfoot = fgEditMode ? '' : `
      <tfoot>
        <tr>
          <td colspan="2">ჯამი (${escapeHtml(group.name)})</td>
          <td id="fgSumHours" style="text-align:center;">${formatHoursNum(stats.hours)}</td>
          <td id="fgSumStudies" style="text-align:center;">${stats.studies}</td>
          <td id="fgSumPart" colspan="2" style="text-align:right;">ი: ${stats.onlyYCount || 0} • მონაწ.: ${stats.participated}/${stats.totalMembers}</td>
        </tr>
      </tfoot>`;

    const inactiveCount = members.filter(m => {
      const ent = entries[m.id] || {};
      return !isParticipatedFlag(ent.hours) && isInactiveEntry(ent);
    }).length;
    const missingMembers = members.filter(m => {
      const ent = entries[m.id] || {};
      return !isParticipatedFlag(ent.hours) && !isInactiveEntry(ent);
    });
    const missingCount = missingMembers.length;
    const singleShareMsg = [
      `⏳ ${group.fullName || group.name} — ${MONTHS_KA[fgMonth]} ${fgYear}`,
      `ჩაუბარებელია (${missingCount}):`,
      ...missingMembers.map((m, i) => `${i + 1}. ${m.name} — ${group.number}-ჯგ. (${group.name})`)
    ].join('\n');
    const singleShareEnc = encodeURIComponent(singleShareMsg);
    const missingBannerHtml = fgShowOnlyMissing && !fgEditMode ? `
      <div class="fg-remind-bar">
        <span>⏳ ჩაუბარებელია: <strong>${missingCount}</strong>${inactiveCount ? ` • არააქტ.: ${inactiveCount}` : ''}</span>
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-secondary" data-fg-copy-missing="1">📋 სიის კოპირება</button>
          <a class="terr-coord-app wa" href="https://wa.me/?text=${singleShareEnc}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="terr-coord-app viber" href="viber://forward?text=${singleShareEnc}">Viber</a>
        </div>
      </div>` : '';

    els.myGroupExcelWrap.innerHTML = `${missingBannerHtml}
      <table class="excel-group-table fg-table">
        <thead>${thead}</thead>
        <tbody>${tbody || '<tr><td colspan="6" style="text-align:center; padding:14px;" class="muted-small">🎉 ამ თვეში ყველამ ჩააბარა!</td></tr>'}</tbody>
        ${tfoot}
      </table>`;

    if (els.myGroupCountLabel) {
      els.myGroupCountLabel.textContent = `შევსებულია: ${stats.participated} / ${stats.totalMembers} • საათი: ${formatHoursNum(stats.hours)} • შესწ.: ${stats.studies}`;
    }
  }

  // Event listeners for Field Groups
  if (els.fgMissingToggleBtn) {
    els.fgMissingToggleBtn.addEventListener('click', () => {
      fgShowOnlyMissing = !fgShowOnlyMissing;
      renderMyGroupTable();
    });
  }

  // Service Year Summary Modal (სამსახურებრივი წლის შეჯამება: სექ → აგვ)
  function openFgYearSummaryModal() {
    if (!els.fgYearSummaryModal || !els.fgYearSummaryBody) return;
    const visible = getVisibleFieldGroups();
    const targets = getSummaryTargetGroups(visible);
    const syStart = fgServiceYearStart(fgYear, fgMonth);
    const scopeLabel = (fgActiveGroupId === 'ALL' || targets.length > 1)
      ? `ყველა ჯგუფი (${targets.length})`
      : (targets[0] ? (targets[0].fullName || targets[0].name) : '');

    if (els.fgYearSummaryTitle) {
      els.fgYearSummaryTitle.textContent = `📊 წლიური (${syStart}–${syStart + 1}) — ${scopeLabel}`;
    }

    let totH = 0, totY = 0, totSt = 0, totPart = 0, activeMonths = 0;
    const rowsHtml = FG_SERVICE_MONTH_ORDER.map(mo => {
      const yr = mo >= 8 ? syStart : syStart + 1;
      const mk = fgMonthKey(yr, mo);
      const st = calcAllGroupsMonthStats(targets, mk);
      const hasAny = st.hours > 0 || st.studies > 0 || st.participated > 0;
      if (hasAny) {
        activeMonths++;
        totH += st.hours;
        totY += st.onlyYCount || 0;
        totSt += st.studies;
        totPart += st.participated;
      }
      return `
        <tr>
          <td class="fg-cell-name">${MONTHS_KA[mo]} ${yr}</td>
          <td style="text-align:center; font-weight:700;">${hasAny ? formatHoursNum(st.hours) : '—'}</td>
          <td style="text-align:center;">${hasAny ? (st.onlyYCount || 0) : '—'}</td>
          <td style="text-align:center;">${hasAny ? st.studies : '—'}</td>
          <td style="text-align:center;">${hasAny ? `${st.participated}/${st.totalMembers}` : '—'}</td>
        </tr>`;
    }).join('');

    els.fgYearSummaryBody.innerHTML = `
      <table class="excel-group-table fg-table" style="min-width:340px;">
        <thead>
          <tr><th>თვე</th><th>საათი</th><th>„ი“</th><th>შესწ.</th><th>ჩაბარებული</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
        <tfoot>
          <tr>
            <td>ჯამი</td>
            <td style="text-align:center;">${formatHoursNum(totH)}</td>
            <td style="text-align:center;">${totY}</td>
            <td style="text-align:center;">${totSt}</td>
            <td style="text-align:center;">${totPart}</td>
          </tr>
        </tfoot>
      </table>`;

    if (els.fgYearSummaryAvg) {
      if (activeMonths > 0) {
        els.fgYearSummaryAvg.textContent = `საშუალო თვეში (${activeMonths} თვე): ${formatHoursNum(totH / activeMonths)} სთ • „ი“: ${(totY / activeMonths).toFixed(1)} • შესწ.: ${(totSt / activeMonths).toFixed(1)}`;
      } else {
        els.fgYearSummaryAvg.textContent = 'ამ სამსახურებრივ წელში მონაცემები ჯერ არ არის.';
      }
    }
    els.fgYearSummaryModal.classList.remove('hidden');
  }

  if (els.fgYearSummaryBtn) els.fgYearSummaryBtn.addEventListener('click', openFgYearSummaryModal);
  if (els.closeFgYearSummaryBtn) els.closeFgYearSummaryBtn.addEventListener('click', () => {
    if (els.fgYearSummaryModal) els.fgYearSummaryModal.classList.add('hidden');
  });

  // JSON Backup & Restore for all 7 field groups
  if (els.fgExportJsonBtn) {
    els.fgExportJsonBtn.addEventListener('click', () => {
      if (!isFieldGroupsAdmin()) return;
      const payload = {
        app: 'chemi-msaxureba',
        type: 'field-groups-backup',
        exportedAt: new Date().toISOString(),
        groups: fieldGroups
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jgufebi-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('7 ჯგუფის სარეზერვო ასლი (JSON) ჩამოიტვირთა ✓');
    });
  }
  if (els.fgImportJsonBtn && els.fgImportJsonInput) {
    els.fgImportJsonBtn.addEventListener('click', () => {
      if (!isFieldGroupsAdmin()) return;
      els.fgImportJsonInput.click();
    });
    els.fgImportJsonInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file || !isFieldGroupsAdmin()) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.groups) ? parsed.groups : null);
        if (!list || list.length === 0) {
          showToast('JSON ფაილი არასწორია');
          return;
        }
        if (!confirm(`აღდგეს ${list.length} ჯგუფი სარეზერვო ასლიდან?`)) return;
        fieldGroups = list;
        sortFieldGroups();
        saveFieldGroupsLocal();
        for (const g of fieldGroups) {
          await persistFieldGroupToCloud(g.id, false);
        }
        renderMyGroupTable();
        renderAdminFieldGroupsSummary();
        showToast(`${list.length} ჯგუფი აღდგა და სინქრონიზდა ✓`);
      } catch (err) {
        console.warn('JSON restore failed:', err);
        showToast('აღდგენა ვერ მოხერხდა');
      }
    });
  }

  if (els.fgGroupTabs) {
    els.fgGroupTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fg-tab]');
      if (!btn) return;
      fgActiveGroupId = btn.dataset.fgTab;
      renderMyGroupTable();
    });
  }

  if (els.fgMonthStrip) {
    els.fgMonthStrip.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fg-month]');
      if (!btn) return;
      fgMonth = parseInt(btn.dataset.fgMonth, 10);
      fgYear = parseInt(btn.dataset.fgYear, 10);
      renderMyGroupTable();
    });
  }

  if (els.fgPrevMonthBtn) {
    els.fgPrevMonthBtn.addEventListener('click', () => {
      fgYear--;
      renderMyGroupTable();
    });
  }
  if (els.fgNextMonthBtn) {
    els.fgNextMonthBtn.addEventListener('click', () => {
      fgYear++;
      renderMyGroupTable();
    });
  }

  if (els.fgToggleEditNamesBtn) {
    els.fgToggleEditNamesBtn.addEventListener('click', () => {
      if (fgActiveGroupId === 'ALL') {
        const vis = getVisibleFieldGroups();
        if (vis.length > 0) fgActiveGroupId = vis[0].id;
      }
      fgEditMode = !fgEditMode;
      renderMyGroupTable();
    });
  }

  if (els.fgAddMemberBtn) {
    els.fgAddMemberBtn.addEventListener('click', () => {
      const g = fieldGroups.find(x => x.id === fgActiveGroupId);
      if (!g) return;
      if (!Array.isArray(g.members)) g.members = [];
      g.members.push({
        id: `m_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        name: 'ახალი წევრი',
        role: ''
      });
      fgEditMode = true;
      scheduleFieldGroupSave(g.id);
      renderMyGroupTable();
      const last = els.myGroupExcelWrap.querySelector('tbody tr:last-child [data-fg-field="memberName"]');
      if (last) { last.focus(); last.select(); }
    });
  }

  if (els.myGroupExcelWrap) {
    els.myGroupExcelWrap.addEventListener('click', (e) => {
      const copyMissingAllBtn = e.target.closest('[data-fg-copy-missing-all]');
      if (copyMissingAllBtn) {
        const vis = getVisibleFieldGroups();
        const mk = fgMonthKey();
        const lines = [];
        for (const grp of vis) {
          const ge = (grp.entriesByMonth && grp.entriesByMonth[mk]) || {};
          for (const m of (grp.members || [])) {
            const ent = ge[m.id] || {};
            if (!isParticipatedFlag(ent.hours) && !isInactiveEntry(ent)) {
              lines.push(`${lines.length + 1}. ${m.name} — ${grp.number}-ჯგ. (${grp.name})`);
            }
          }
        }
        if (lines.length === 0) { showToast('🎉 ყველა ჯგუფში ჩაბარებულია!'); return; }
        const msg = `⏳ ჩაუბარებელი — ${MONTHS_KA[fgMonth]} ${fgYear} (${lines.length}):\n${lines.join('\n')}`;
        navigator.clipboard.writeText(msg)
          .then(() => showToast('ჩაუბარებლების სია დაკოპირდა 📋'))
          .catch(() => showToast('კოპირება ვერ მოხერხდა'));
        return;
      }

      const copyMissingBtn = e.target.closest('[data-fg-copy-missing]');
      if (copyMissingBtn) {
        const curEntries = (g.entriesByMonth && g.entriesByMonth[mKey]) || {};
        const names = (g.members || [])
          .filter(m => {
            const ent = curEntries[m.id] || {};
            return !isParticipatedFlag(ent.hours) && !isInactiveEntry(ent);
          })
          .map((m, i) => `${i + 1}. ${m.name} — ${g.number}-ჯგ. (${g.name})`);
        if (names.length === 0) { showToast('🎉 ყველამ ჩააბარა!'); return; }
        const msg = `⏳ ${g.fullName || g.name} — ${MONTHS_KA[fgMonth]} ${fgYear}\nჩაუბარებელია (${names.length}):\n${names.join('\n')}`;
        navigator.clipboard.writeText(msg)
          .then(() => showToast('ჩაუბარებლების სია დაკოპირდა 📋'))
          .catch(() => showToast('კოპირება ვერ მოხერხდა'));
        return;
      }

      const openCard = e.target.closest('[data-fg-open]');
      if (openCard) {
        fgActiveGroupId = openCard.dataset.fgOpen;
        renderMyGroupTable();
        return;
      }
      const g = fieldGroups.find(x => x.id === fgActiveGroupId);
      if (!g) return;
      const mKey = fgMonthKey();

      const yBtn = e.target.closest('[data-fg-toggle-y]');
      if (yBtn) {
        const mid = yBtn.dataset.fgToggleY;
        if (!g.entriesByMonth) g.entriesByMonth = {};
        if (!g.entriesByMonth[mKey]) g.entriesByMonth[mKey] = {};
        const cur = g.entriesByMonth[mKey][mid] || { hours: '', studies: '', note: '' };
        const wasY = /^[იiIyY✓✔+]+$/i.test(String(cur.hours || '').trim());
        cur.hours = wasY ? '' : 'ი';
        g.entriesByMonth[mKey][mid] = cur;
        scheduleFieldGroupSave(g.id);
        if (fgShowOnlyMissing) {
          renderMyGroupTable();
        } else {
          // Instant zero-rebuild DOM update for snappy mobile taps
          yBtn.classList.toggle('active', !wasY);
          const inp = els.myGroupExcelWrap.querySelector(`[data-fg-field="hours"][data-mid="${mid}"]`);
          if (inp) inp.value = cur.hours;
          updateFieldGroupSummaryOnly();
        }
        return;
      }

      const upBtn = e.target.closest('[data-fg-up]');
      if (upBtn) {
        const i = parseInt(upBtn.dataset.fgUp, 10);
        if (i > 0 && i < g.members.length) {
          [g.members[i - 1], g.members[i]] = [g.members[i], g.members[i - 1]];
          scheduleFieldGroupSave(g.id);
          renderMyGroupTable();
        }
        return;
      }

      const downBtn = e.target.closest('[data-fg-down]');
      if (downBtn) {
        const i = parseInt(downBtn.dataset.fgDown, 10);
        if (i >= 0 && i < g.members.length - 1) {
          [g.members[i], g.members[i + 1]] = [g.members[i + 1], g.members[i]];
          scheduleFieldGroupSave(g.id);
          renderMyGroupTable();
        }
        return;
      }

      const delBtn = e.target.closest('[data-fg-del]');
      if (delBtn) {
        const mid = delBtn.dataset.fgDel;
        const m = g.members.find(x => x.id === mid);
        if (!m) return;
        if (!confirm(`წაიშალოს „${m.name}“ ჯგუფიდან?`)) return;
        g.members = g.members.filter(x => x.id !== mid);
        scheduleFieldGroupSave(g.id);
        renderMyGroupTable();
      }
    });

    els.myGroupExcelWrap.addEventListener('input', (e) => {
      const el = e.target.closest('[data-fg-field]');
      if (!el) return;
      const g = fieldGroups.find(x => x.id === fgActiveGroupId);
      if (!g) return;
      const field = el.dataset.fgField;
      const mid = el.dataset.mid;
      const val = el.value;
      if (field === 'memberName') {
        const m = g.members.find(x => x.id === mid);
        if (m) m.name = val.slice(0, 120);
        scheduleFieldGroupSave(g.id);
        return;
      }
      const mKey = fgMonthKey();
      if (!g.entriesByMonth) g.entriesByMonth = {};
      if (!g.entriesByMonth[mKey]) g.entriesByMonth[mKey] = {};
      if (!g.entriesByMonth[mKey][mid]) g.entriesByMonth[mKey][mid] = { hours: '', studies: '', note: '' };
      g.entriesByMonth[mKey][mid][field] = val.trim().slice(0, 200);
      if (field === 'hours') {
        const yBtn = els.myGroupExcelWrap.querySelector(`[data-fg-toggle-y="${mid}"]`);
        if (yBtn) yBtn.classList.toggle('active', /^[იiIyY✓✔+]+$/i.test(val.trim()));
      }
      scheduleFieldGroupSave(g.id);
      updateFieldGroupSummaryOnly();
    });

    els.myGroupExcelWrap.addEventListener('change', (e) => {
      const roleSel = e.target.closest('[data-fg-field="memberRole"]');
      if (roleSel) {
        const g = fieldGroups.find(x => x.id === fgActiveGroupId);
        if (!g) return;
        const m = g.members.find(x => x.id === roleSel.dataset.mid);
        if (m) {
          m.role = roleSel.value;
          scheduleFieldGroupSave(g.id);
        }
        return;
      }
      const moveSel = e.target.closest('[data-fg-move-mid]');
      if (moveSel) {
        const src = fieldGroups.find(x => x.id === fgActiveGroupId);
        const dst = fieldGroups.find(x => x.id === moveSel.value);
        if (!src || !dst || src.id === dst.id) return;
        const mid = moveSel.dataset.fgMoveMid;
        const idx = src.members.findIndex(x => x.id === mid);
        if (idx === -1) return;
        const [member] = src.members.splice(idx, 1);
        if (!Array.isArray(dst.members)) dst.members = [];
        dst.members.push(member);
        // Move current month entry along with member
        const mKey = fgMonthKey();
        if (src.entriesByMonth && src.entriesByMonth[mKey] && src.entriesByMonth[mKey][mid]) {
          if (!dst.entriesByMonth) dst.entriesByMonth = {};
          if (!dst.entriesByMonth[mKey]) dst.entriesByMonth[mKey] = {};
          dst.entriesByMonth[mKey][mid] = src.entriesByMonth[mKey][mid];
          delete src.entriesByMonth[mKey][mid];
        }
        persistFieldGroupToCloud(src.id, false);
        persistFieldGroupToCloud(dst.id, false);
        renderMyGroupTable();
        showToast(`„${member.name}“ გადავიდა ჯგუფში „${dst.name}“ ✓`);
      }
    });
  }

  // Populate email autocomplete datalist from registered users/directory
  let fgKnownDirectoryUsers = [];
  async function loadFgMemberEmailSuggestions() {
    if (!els.fgMemberEmailsDatalist) return;
    let users = [];
    if (window.CloudSync) {
      try {
        if (isFieldGroupsAdmin() && window.CloudSync.fetchAllUsers) {
          users = await window.CloudSync.fetchAllUsers();
        } else if (window.CloudSync.fetchDirectory) {
          users = await window.CloudSync.fetchDirectory();
        }
      } catch {}
    }
    const seen = new Set();
    const clean = [];
    for (const u of (users || [])) {
      const em = String(u.email || '').trim().toLowerCase();
      if (!em || seen.has(em)) continue;
      seen.add(em);
      const name = String((u.profile && u.profile.name) || u.name || '').trim();
      const roleLbl = u.role === 'admin' ? ' (ადმინი)' : '';
      clean.push({ email: em, name, label: name ? `${name}${roleLbl}` : (u.role === 'admin' ? 'ადმინი' : '') });
    }
    clean.sort((a, b) => a.email.localeCompare(b.email));
    fgKnownDirectoryUsers = clean;
    els.fgMemberEmailsDatalist.innerHTML = clean
      .map(u => `<option value="${escapeHtml(u.email)}">${escapeHtml(u.label)}</option>`)
      .join('');
  }

  if (els.fgModalOverseerEmail) {
    els.fgModalOverseerEmail.addEventListener('change', () => {
      const em = String(els.fgModalOverseerEmail.value || '').trim().toLowerCase();
      if (!em || !els.fgModalOverseer || els.fgModalOverseer.value.trim()) return;
      const hit = fgKnownDirectoryUsers.find(u => u.email === em);
      if (hit && hit.name) els.fgModalOverseer.value = hit.name;
    });
  }

  // Group Meta Edit / Create Modal
  function openFieldGroupModal(groupId = null, focusOverseerEmail = false) {
    if (!els.fieldGroupEditModal) return;
    loadFgMemberEmailSuggestions();
    fgEditingGroupId = groupId;
    if (groupId) {
      const g = fieldGroups.find(x => x.id === groupId);
      if (!g) return;
      els.fgModalTitle.textContent = focusOverseerEmail
        ? `➕ ჯგუფის ხელმძღვანელის დამატება — ${g.name}`
        : '⚙️ ჯგუფის რედაქტირება';
      els.fgModalNumber.value = g.number || 1;
      els.fgModalName.value = g.name || '';
      els.fgModalFullName.value = g.fullName || '';
      els.fgModalOverseer.value = g.overseer || '';
      els.fgModalOverseerEmail.value = g.overseerEmail || '';
      els.fgModalDeleteBtn.classList.remove('hidden');
    } else {
      const nextNum = fieldGroups.reduce((m, g) => Math.max(m, Number(g.number) || 0), 0) + 1;
      els.fgModalTitle.textContent = '➕ ახალი ჯგუფი';
      els.fgModalNumber.value = nextNum;
      els.fgModalName.value = '';
      els.fgModalFullName.value = '';
      els.fgModalOverseer.value = '';
      els.fgModalOverseerEmail.value = '';
      els.fgModalDeleteBtn.classList.add('hidden');
    }
    els.fieldGroupEditModal.classList.remove('hidden');
    if (focusOverseerEmail && els.fgModalOverseerEmail) {
      setTimeout(() => {
        els.fgModalOverseerEmail.focus();
        els.fgModalOverseerEmail.select();
      }, 60);
    }
  }

  function closeFieldGroupModal() {
    if (els.fieldGroupEditModal) els.fieldGroupEditModal.classList.add('hidden');
    fgEditingGroupId = null;
  }

  if (els.fgAddGroupBtn) els.fgAddGroupBtn.addEventListener('click', () => openFieldGroupModal(null));
  if (els.fgAddOverseerBtn) els.fgAddOverseerBtn.addEventListener('click', () => {
    if (fgActiveGroupId !== 'ALL') openFieldGroupModal(fgActiveGroupId, true);
  });
  if (els.fgEditGroupMetaBtn) els.fgEditGroupMetaBtn.addEventListener('click', () => {
    if (fgActiveGroupId !== 'ALL') openFieldGroupModal(fgActiveGroupId, false);
  });
  if (els.closeFgModalBtn) els.closeFgModalBtn.addEventListener('click', closeFieldGroupModal);
  if (els.fgModalCancelBtn) els.fgModalCancelBtn.addEventListener('click', closeFieldGroupModal);

  // Assistants modal (ქვედამხმარეები — ზედამხედველს შეუძლია თვითონ დაამატოს!)
  let fgAsstGroupId = null;
  function renderFgAssistantsList() {
    if (!els.fgAsstList) return;
    const g = fieldGroups.find(x => x.id === fgAsstGroupId);
    if (!g) return;
    const list = Array.isArray(g.assistantEmails) ? g.assistantEmails : [];
    if (list.length === 0) {
      els.fgAsstList.innerHTML = '<p class="muted-small">დამხმარეები ჯერ არ არის დამატებული.</p>';
      return;
    }
    els.fgAsstList.innerHTML = list.map(em => {
      const hit = (fgKnownDirectoryUsers || []).find(u => u.email === String(em || '').trim().toLowerCase());
      const titleTxt = (hit && hit.name) ? `${hit.name} (${em})` : em;
      return `
      <div class="admin-row">
        <div>
          <div class="admin-row-title">${escapeHtml(titleTxt)}</div>
          <div class="admin-row-sub">დამხმარე — ხედავს და ავსებს მხოლოდ ამ ჯგუფს</div>
        </div>
        <button type="button" class="btn btn-sm btn-danger" data-fg-asst-del="${escapeHtml(em)}">✕</button>
      </div>`;
    }).join('');
  }

  function openFgAssistantsModal(groupId) {
    const g = fieldGroups.find(x => x.id === groupId);
    if (!g || !canManageAssistantsOfGroup(g) || !els.fgAssistantsModal) return;
    loadFgMemberEmailSuggestions();
    fgAsstGroupId = groupId;
    if (els.fgAsstModalTitle) {
      els.fgAsstModalTitle.textContent = `➕ დამხმარეები — ${g.name}`;
    }
    if (els.fgAsstEmailInput) els.fgAsstEmailInput.value = '';
    renderFgAssistantsList();
    els.fgAssistantsModal.classList.remove('hidden');
  }

  function closeFgAssistantsModal() {
    if (els.fgAssistantsModal) els.fgAssistantsModal.classList.add('hidden');
    fgAsstGroupId = null;
  }

  if (els.fgManageAssistantsBtn) {
    els.fgManageAssistantsBtn.addEventListener('click', () => {
      if (fgActiveGroupId !== 'ALL') openFgAssistantsModal(fgActiveGroupId);
    });
  }
  if (els.closeFgAsstModalBtn) els.closeFgAsstModalBtn.addEventListener('click', closeFgAssistantsModal);
  if (els.fgAsstAddBtn) {
    els.fgAsstAddBtn.addEventListener('click', async () => {
      const g = fieldGroups.find(x => x.id === fgAsstGroupId);
      if (!g || !canManageAssistantsOfGroup(g)) return;
      const email = String(els.fgAsstEmailInput.value || '').trim().toLowerCase();
      if (!email || !email.includes('@')) {
        showToast('ჩაწერეთ სწორი Gmail მისამართი');
        return;
      }
      if (!Array.isArray(g.assistantEmails)) g.assistantEmails = [];
      if (g.assistantEmails.includes(email)) {
        showToast('ეს დამხმარე უკვე დამატებულია');
        return;
      }
      if (g.assistantEmails.length >= 20) {
        showToast('მაქსიმუმ 20 დამხმარე');
        return;
      }
      g.assistantEmails.push(email);
      els.fgAsstEmailInput.value = '';
      renderFgAssistantsList();
      renderMyGroupTable();
      await persistFieldGroupToCloud(g.id, true);
    });
  }
  if (els.fgAsstList) {
    els.fgAsstList.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-fg-asst-del]');
      if (!btn) return;
      const g = fieldGroups.find(x => x.id === fgAsstGroupId);
      if (!g || !canManageAssistantsOfGroup(g)) return;
      const target = btn.dataset.fgAsstDel;
      g.assistantEmails = (g.assistantEmails || []).filter(x => x !== target);
      renderFgAssistantsList();
      renderMyGroupTable();
      await persistFieldGroupToCloud(g.id, true);
    });
  }

  if (els.fgModalSaveBtn) {
    els.fgModalSaveBtn.addEventListener('click', async () => {
      const num = parseInt(els.fgModalNumber.value, 10) || 1;
      const name = String(els.fgModalName.value || '').trim();
      if (!name) { showToast('ჩაწერეთ ჯგუფის სახელი'); return; }
      const fullName = String(els.fgModalFullName.value || '').trim() || `${num}-ჯგუფი (${name})`;
      const overseer = String(els.fgModalOverseer.value || '').trim();
      const overseerEmail = String(els.fgModalOverseerEmail.value || '').trim().toLowerCase();

      if (fgEditingGroupId) {
        const g = fieldGroups.find(x => x.id === fgEditingGroupId);
        if (g) {
          g.number = num;
          g.name = name;
          g.fullName = fullName;
          g.overseer = overseer;
          g.overseerEmail = overseerEmail;
          sortFieldGroups();
          await persistFieldGroupToCloud(g.id, true);
        }
      } else {
        const newId = `group-${Date.now()}`;
        fieldGroups.push({
          id: newId,
          number: num,
          name,
          fullName,
          overseer,
          overseerEmail,
          members: [],
          entriesByMonth: {}
        });
        sortFieldGroups();
        fgActiveGroupId = newId;
        await persistFieldGroupToCloud(newId, true);
      }
      closeFieldGroupModal();
      renderMyGroupTable();
      renderAdminFieldGroupsSummary();
    });
  }

  if (els.fgModalDeleteBtn) {
    els.fgModalDeleteBtn.addEventListener('click', async () => {
      if (!fgEditingGroupId) return;
      const g = fieldGroups.find(x => x.id === fgEditingGroupId);
      if (!g) return;
      if (!confirm(`ნამდვილად წაიშალოს „${g.name}“?`)) return;
      fieldGroups = fieldGroups.filter(x => x.id !== fgEditingGroupId);
      saveFieldGroupsLocal();
      if (window.CloudSync && window.CloudSync.deleteFieldGroup) {
        try { await window.CloudSync.deleteFieldGroup(g.id, g.congId); } catch {}
      }
      fgActiveGroupId = 'ALL';
      closeFieldGroupModal();
      renderMyGroupTable();
      renderAdminFieldGroupsSummary();
      showToast('ჯგუფი წაიშალა');
    });
  }

  if (els.fgSettingsToggleBtn && els.fgSettingsPanel) {
    els.fgSettingsToggleBtn.addEventListener('click', () => {
      const isHidden = els.fgSettingsPanel.classList.toggle('hidden');
      els.fgSettingsToggleBtn.classList.toggle('active', !isHidden);
      els.fgSettingsToggleBtn.setAttribute('aria-expanded', String(!isHidden));
    });
  }

  if (els.saveMyGroupBtn) {
    els.saveMyGroupBtn.addEventListener('click', async () => {
      if (fgActiveGroupId === 'ALL') {
        for (const g of fieldGroups) await persistFieldGroupToCloud(g.id, false);
        showToast('ყველა ჯგუფი შენახულია და განახლდა ადმინთან ✓');
      } else {
        await persistFieldGroupToCloud(fgActiveGroupId, true);
      }
      renderAdminFieldGroupsSummary();
    });
  }

  if (els.copyMyGroupBtn) {
    els.copyMyGroupBtn.addEventListener('click', async () => {
      const mKey = fgMonthKey();
      const visible = getVisibleFieldGroups();
      const targets = fgActiveGroupId === 'ALL' ? visible : visible.filter(g => g.id === fgActiveGroupId);
      const lines = [`📊 ანგარიში — ${MONTHS_KA[fgMonth]} ${fgYear}`];
      for (const g of targets) {
        const s = calcGroupMonthStats(g, mKey);
        lines.push(`\n${g.fullName || g.name}: ${formatHoursNum(s.hours)} სთ | შესწ.: ${s.studies} | ჩაბ.: ${s.participated}/${s.totalMembers}`);
        if (targets.length === 1) {
          const entries = (g.entriesByMonth && g.entriesByMonth[mKey]) || {};
          g.members.forEach((m, i) => {
            const e = entries[m.id] || {};
            const info = [e.hours ? `${e.hours}` : '', e.studies ? `შესწ:${e.studies}` : '', m.role || '', e.note || ''].filter(Boolean).join(' • ');
            lines.push(`${i + 1}. ${m.name}${info ? ' — ' + info : ''}`);
          });
        }
      }
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        showToast('ანგარიში დაკოპირდა 📋');
      } catch {
        showToast('კოპირება ვერ მოხერხდა');
      }
    });
  }

  // Helper: build clean HTML report for Excel (.xls) and Printing (A4)
  function buildFieldGroupsReportHtml(targets, mKey, forPrint = false) {
    const monthTitle = `${MONTHS_KA[fgMonth]} ${fgYear}`;
    const totalStats = calcAllGroupsMonthStats(targets, mKey);
    const sections = targets.map(g => {
      const entries = (g.entriesByMonth && g.entriesByMonth[mKey]) || {};
      const st = calcGroupMonthStats(g, mKey);
      const rows = (g.members || []).map((m, i) => {
        const e = entries[m.id] || {};
        return `
          <tr>
            <td style="text-align:center;">${i + 1}</td>
            <td>${escapeHtml(m.name)}</td>
            <td style="text-align:center;">${escapeHtml(e.hours || '')}</td>
            <td style="text-align:center;">${escapeHtml(e.studies || '')}</td>
            <td style="text-align:center;">${escapeHtml(m.role || '')}</td>
            <td>${escapeHtml(e.note || '')}</td>
          </tr>`;
      }).join('');
      return `
        <div class="grp-block" style="margin-bottom:22px; ${forPrint ? 'page-break-inside:avoid;' : ''}">
          <h3 style="margin:0 0 6px; font-size:14pt;">${escapeHtml(g.fullName || `${g.number}-ჯგუფი (${g.name})`)} — ${escapeHtml(monthTitle)}</h3>
          <table border="1" cellspacing="0" cellpadding="5" style="width:100%; border-collapse:collapse; font-size:10pt;">
            <thead>
              <tr style="background:#e2e8f0; font-weight:bold;">
                <th style="width:36px;">№</th>
                <th>სახელი და გვარი</th>
                <th style="width:82px;">საათი / ი</th>
                <th style="width:72px;">ბიბლ. შესწ.</th>
                <th style="width:100px;">პასუხისმგ.</th>
                <th>შენიშვნა</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
            <tfoot>
              <tr style="background:#f1f5f9; font-weight:bold;">
                <td colspan="2">ჯამი (${escapeHtml(g.name)})</td>
                <td style="text-align:center;">${formatHoursNum(st.hours)}</td>
                <td style="text-align:center;">${st.studies}</td>
                <td colspan="2">„ი“: ${st.onlyYCount || 0} | პიონერი: ${st.pioneers} | ჩაბარებული: ${st.participated}/${st.totalMembers}</td>
              </tr>
            </tfoot>
          </table>
        </div>`;
    }).join('');

    const grandBar = targets.length > 1 ? `
      <div style="margin-bottom:14px; padding:8px 10px; border:1px solid #94a3b8; background:#f8fafc; font-weight:bold; font-size:10.5pt;">
        სულ (${targets.length} ჯგუფი) — ${escapeHtml(monthTitle)}:
        საათი: ${formatHoursNum(totalStats.hours)} |
        „ი“: ${totalStats.onlyYCount || 0} |
        ბიბლ. შესწ.: ${totalStats.studies} |
        პიონერი: ${totalStats.pioneers} |
        ჩაბარებული: ${totalStats.participated}/${totalStats.totalMembers}
      </div>` : '';

    return `<!DOCTYPE html>
<html lang="ka">
<head>
<meta charset="utf-8">
<title>ანგარიში — ${escapeHtml(monthTitle)}</title>
<style>
  body { font-family: "Sylfaen", "DejaVu Sans", Arial, sans-serif; color: #0f172a; margin: 16px; }
  table, th, td { border: 1px solid #64748b; }
  th, td { padding: 5px 7px; }
  @media print {
    body { margin: 8mm; }
    .no-print { display: none !important; }
  }
</style>
</head>
<body>
  ${forPrint ? `<div class="no-print" style="margin-bottom:12px;"><button onclick="window.print()" style="padding:8px 16px; font-size:13px; cursor:pointer;">🖨️ ბეჭდვა</button></div>` : ''}
  ${grandBar}
  ${sections}
</body>
</html>`;
  }

  if (els.fgExportExcelBtn) {
    els.fgExportExcelBtn.addEventListener('click', () => {
      const mKey = fgMonthKey();
      const visible = getVisibleFieldGroups();
      const targets = fgActiveGroupId === 'ALL' ? visible : visible.filter(g => g.id === fgActiveGroupId);
      if (targets.length === 0) { showToast('მონაცემები არ არის'); return; }
      const html = buildFieldGroupsReportHtml(targets, mKey, false);
      const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const suffix = targets.length === 1 ? `jgufi-${targets[0].number}` : 'yvela-jgufi';
      a.download = `${suffix}-${mKey}.xls`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Excel ფაილი ჩამოიტვირთა ✓');
    });
  }

  if (els.fgPrintBtn) {
    els.fgPrintBtn.addEventListener('click', () => {
      const mKey = fgMonthKey();
      const visible = getVisibleFieldGroups();
      const targets = fgActiveGroupId === 'ALL' ? visible : visible.filter(g => g.id === fgActiveGroupId);
      if (targets.length === 0) { showToast('მონაცემები არ არის'); return; }
      const html = buildFieldGroupsReportHtml(targets, mKey, true);
      const win = window.open('', '_blank');
      if (!win) {
        showToast('გთხოვთ დაუშვათ pop-up ფანჯარა ბეჭდვისთვის');
        return;
      }
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => { try { win.print(); } catch {} }, 250);
    });
  }

  if (els.fgExportCsvBtn) {
    els.fgExportCsvBtn.addEventListener('click', () => {
      const mKey = fgMonthKey();
      const visible = getVisibleFieldGroups();
      const targets = fgActiveGroupId === 'ALL' ? visible : visible.filter(g => g.id === fgActiveGroupId);
      const esc = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
      let csv = '\uFEFFჯგუფი,№,სახელი და გვარი,საათი/ი,ბიბლ. შესწ.,პასუხისმგ.,შენიშვნა\n';
      for (const g of targets) {
        const entries = (g.entriesByMonth && g.entriesByMonth[mKey]) || {};
        g.members.forEach((m, i) => {
          const e = entries[m.id] || {};
          csv += [esc(g.fullName || g.name), i + 1, esc(m.name), esc(e.hours || ''), esc(e.studies || ''), esc(m.role || ''), esc(e.note || '')].join(',') + '\n';
        });
      }
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `jgufebi-${mKey}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('CSV ჩამოიტვირთა ✓');
    });
  }

  function updateMyGroupBtnVisibility() {
    if (fieldGroups.length === 0) loadFieldGroupsLocal();
    const canSee = canAccessFieldGroupsTab();
    if (els.showPersonalMyGroupBtn) {
      els.showPersonalMyGroupBtn.classList.toggle('hidden', !canSee);
    }
    if (els.personalModeBar) {
      els.personalModeBar.classList.toggle('cols-3', !canSee);
    }
    if (!canSee && els.personalMyGroupPanel && !els.personalMyGroupPanel.classList.contains('hidden')) {
      setPersonalViewMode('service');
    }
  }

  function setPersonalViewMode(mode) {
    if (!els.personalServicePanel || !els.personalNotesPanel) return;
    const isNotes = mode === 'notes';
    const isBible = mode === 'bible';
    const isGroup = mode === 'group' && canAccessFieldGroupsTab();
    const isService = !isNotes && !isBible && !isGroup;
    if (els.showPersonalBibleBtn) els.showPersonalBibleBtn.classList.toggle('active', isBible);
    if (els.showPersonalServiceBtn) els.showPersonalServiceBtn.classList.toggle('active', isService);
    if (els.showPersonalNotesBtn) els.showPersonalNotesBtn.classList.toggle('active', isNotes);
    if (els.showPersonalMyGroupBtn) els.showPersonalMyGroupBtn.classList.toggle('active', isGroup);
    if (els.personalBiblePanel) els.personalBiblePanel.classList.toggle('hidden', !isBible);
    if (els.personalMyGroupPanel) els.personalMyGroupPanel.classList.toggle('hidden', !isGroup);
    document.body.classList.toggle('fg-wide-mode', isGroup);
    els.personalServicePanel.classList.toggle('hidden', !isService);
    els.personalNotesPanel.classList.toggle('hidden', !isNotes);
    if (isNotes) {
      renderNotes();
      renderReturnVisits();
    } else if (isBible) {
      renderBibleReading();
    } else if (isGroup) {
      renderMyGroupTable();
    }
  }
  if (els.showPersonalBibleBtn) els.showPersonalBibleBtn.addEventListener('click', () => setPersonalViewMode('bible'));
  if (els.showPersonalServiceBtn) els.showPersonalServiceBtn.addEventListener('click', () => setPersonalViewMode('service'));
  if (els.showPersonalNotesBtn) els.showPersonalNotesBtn.addEventListener('click', () => setPersonalViewMode('notes'));
  if (els.showPersonalMyGroupBtn) els.showPersonalMyGroupBtn.addEventListener('click', () => setPersonalViewMode('group'));

  // Return Visits (განმეორებითი მონახულებები)
  let logsViewMode = 'notes'; // 'notes' | 'rv'
  function setLogsViewMode(mode) {
    logsViewMode = mode;
    if (els.showNotesTabBtn) els.showNotesTabBtn.classList.toggle('active', mode === 'notes');
    if (els.showRvTabBtn) els.showRvTabBtn.classList.toggle('active', mode === 'rv');
    if (els.notesPanel) els.notesPanel.classList.toggle('hidden', mode !== 'notes');
    if (els.returnVisitsPanel) els.returnVisitsPanel.classList.toggle('hidden', mode !== 'rv');
  }

  if (els.showNotesTabBtn) els.showNotesTabBtn.addEventListener('click', () => setLogsViewMode('notes'));
  if (els.showRvTabBtn) els.showRvTabBtn.addEventListener('click', () => setLogsViewMode('rv'));

  function renderReturnVisits() {
    if (!els.returnVisitsList) return;
    const list = Array.isArray(state.returnVisits) ? state.returnVisits : [];

    // Collect interested houses from both assigned territories and local maps
    const terrRvs = [];
    const allTerrs = [...(assignedTerritories || []), ...(state.maps || [])];
    for (const t of allTerrs) {
      for (const h of (t.houses || [])) {
        if (h.status === 'interested') {
          terrRvs.push({
            terrTitle: formatTerritoryTitle(t),
            num: h.num,
            name: h.name || '',
            note: h.note || ''
          });
        }
      }
    }

    if (els.rvCountBadge) {
      els.rvCountBadge.textContent = String(list.length + terrRvs.length);
    }

    if (list.length === 0) {
      els.returnVisitsList.innerHTML = `
        <div class="empty-state">
          ჯერ განმეორებითი მონახულებები არ გაქვს.<br>დააჭირე <strong>„+ დამატება“</strong>-ს.
        </div>`;
    } else {
      els.returnVisitsList.innerHTML = list.map(rv => `
        <div class="rv-card" data-rv-id="${escapeHtml(rv.id)}">
          <div class="rv-card-top">
            <div class="rv-card-title">🔄 ${escapeHtml(rv.name)}</div>
            ${rv.nextDate ? `<span class="rv-card-next">📅 ${escapeHtml(rv.nextDate)}</span>` : ''}
          </div>
          ${rv.address ? `<div class="rv-card-meta">📍 ${escapeHtml(rv.address)}</div>` : ''}
          ${rv.topic ? `<div class="rv-card-meta">💬 ${escapeHtml(rv.topic)}</div>` : ''}
          ${rv.note ? `<div class="rv-card-meta">📝 ${escapeHtml(rv.note)}</div>` : ''}
        </div>
      `).join('');

      els.returnVisitsList.querySelectorAll('[data-rv-id]').forEach(card => {
        card.addEventListener('click', () => openRvModal(card.dataset.rvId));
      });
    }

    if (els.territoryRvWrap && els.territoryRvList) {
      if (terrRvs.length === 0) {
        els.territoryRvWrap.classList.add('hidden');
      } else {
        els.territoryRvWrap.classList.remove('hidden');
        els.territoryRvList.innerHTML = terrRvs.map(item => `
          <div class="rv-card" style="cursor:default;">
            <div class="rv-card-top">
              <div class="rv-card-title">🏠 № ${escapeHtml(item.num)}${item.name ? ` — ${escapeHtml(item.name)}` : ''}</div>
              <span class="rv-card-next">⭐ უბნიდან</span>
            </div>
            <div class="rv-card-meta">🗺️ ${escapeHtml(item.terrTitle)}</div>
            ${item.note ? `<div class="rv-card-meta">📝 ${escapeHtml(item.note)}</div>` : ''}
          </div>
        `).join('');
      }
    }
  }

  function openRvModal(id = null) {
    if (!els.returnVisitModal) return;
    if (id) {
      const rv = (state.returnVisits || []).find(x => x.id === id);
      if (!rv) return;
      els.rvModalTitle.textContent = 'განმეორებითის რედაქტირება';
      els.rvIdInput.value = rv.id;
      els.rvNameInput.value = rv.name || '';
      els.rvAddressInput.value = rv.address || '';
      els.rvTopicInput.value = rv.topic || '';
      els.rvNextDateInput.value = rv.nextDate || '';
      els.rvNoteInput.value = rv.note || '';
      els.deleteRvBtn.classList.remove('hidden');
    } else {
      els.rvModalTitle.textContent = 'ახალი განმეორებითი';
      els.rvIdInput.value = '';
      els.rvNameInput.value = '';
      els.rvAddressInput.value = '';
      els.rvTopicInput.value = '';
      els.rvNextDateInput.value = '';
      els.rvNoteInput.value = '';
      els.deleteRvBtn.classList.add('hidden');
    }
    els.returnVisitModal.classList.remove('hidden');
  }

  function closeRvModal() {
    if (els.returnVisitModal) els.returnVisitModal.classList.add('hidden');
  }

  if (els.addRvBtn) els.addRvBtn.addEventListener('click', () => openRvModal());
  if (els.closeRvModalBtn) els.closeRvModalBtn.addEventListener('click', closeRvModal);
  if (els.returnVisitModal) {
    els.returnVisitModal.addEventListener('click', (e) => {
      if (e.target === els.returnVisitModal) closeRvModal();
    });
  }

  if (els.returnVisitForm) {
    els.returnVisitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = els.rvIdInput.value;
      const item = {
        id: id || ('rv_' + Date.now()),
        name: els.rvNameInput.value.trim(),
        address: els.rvAddressInput.value.trim(),
        topic: els.rvTopicInput.value.trim(),
        nextDate: els.rvNextDateInput.value,
        note: els.rvNoteInput.value.trim(),
        updatedAt: Date.now()
      };
      if (!item.name) return;
      if (!Array.isArray(state.returnVisits)) state.returnVisits = [];
      if (id) {
        const idx = state.returnVisits.findIndex(x => x.id === id);
        if (idx !== -1) state.returnVisits[idx] = item;
      } else {
        state.returnVisits.unshift(item);
      }
      saveState();
      closeRvModal();
      renderReturnVisits();
      showToast('განმეორებითი შენახულია 🔄');
    });
  }

  if (els.deleteRvBtn) {
    els.deleteRvBtn.addEventListener('click', () => {
      const id = els.rvIdInput.value;
      if (!id) return;
      state.returnVisits = (state.returnVisits || []).filter(x => x.id !== id);
      saveState();
      closeRvModal();
      renderReturnVisits();
      showToast('განმეორებითი წაიშალა');
    });
  }

  function buildReportText() {
    const mData = getMonthData();
    const { fieldMins, creditMins, totalMins } = getMonthMinutesByType();
    const wholeHours = Math.floor(fieldMins / 60);
    const remMins = fieldMins % 60;

    const elderGreeting = state.profile.elderName
      ? `გამარჯობა, ${state.profile.elderName}!\n`
      : '';

    const nameLine = state.profile.name ? `👤 სახელი: ${state.profile.name}\n` : '';
    const monthLine = `📅 თვე: ${MONTHS_KA[currentMonth]} ${currentYear}\n`;

    const isPioneer = state.profile.role !== 'publisher';
    const showHours = isPioneer || state.profile.countHoursForPublisher;
    const participated = totalMins > 0 || mData.participated;

    let body = '';
    if (isPioneer) {
      const roleShort = state.profile.role === 'pioneer' ? 'პიონერი' : 'დამხმარე პიონერი';
      body += `📌 სტატუსი: ${roleShort}\n`;
    } else {
      body += `✅ მსახურებაში მონაწილეობა: ${participated ? 'დიახ' : 'არა'}\n`;
    }

    if (showHours) {
      const timeStr = remMins > 0 ? `${wholeHours} სთ ${remMins} წთ` : `${wholeHours} სთ`;
      body += `⏱️ საათები: ${timeStr}\n`;
    }

    if (creditMins > 0) {
      const cH = Math.floor(creditMins / 60);
      const cM = creditMins % 60;
      const creditStr = cM > 0 ? `${cH} სთ ${cM} წთ` : `${cH} სთ`;
      body += `🏅 კრედიტი: ${creditStr}\n`;
    }

    body += `📖 ბიბლიის შესწავლები: ${mData.studies || 0}`;

    if (mData.comment && mData.comment.trim()) {
      body += `\n💬 კომენტარი: ${mData.comment.trim()}`;
    }

    return `${elderGreeting}მსახურების ანგარიში\n${nameLine}${monthLine}${body}`;
  }

  function renderReport() {
    const mData = getMonthData();
    els.reportMonthBadge.textContent = MONTHS_KA[currentMonth];
    els.reportCommentInput.value = mData.comment || '';
    els.reportSentCheckbox.checked = Boolean(mData.sent);
    els.reportPreviewText.textContent = buildReportText();

    // Service Year (Sept -> Aug)
    const syStartYear = currentMonth >= 8 ? currentYear : currentYear - 1;
    els.serviceYearLabel.textContent = `${syStartYear}–${syStartYear + 1} სამსახურებრივი წელი (სექ–აგვ)`;

    let syMins = 0;
    let syActive = 0;
    let syMaxStudies = 0;

    for (let i = 0; i < 12; i++) {
      const m = (8 + i) % 12;
      const y = m >= 8 ? syStartYear : syStartYear + 1;
      const k = monthKey(y, m);
      const md = state.months[k];
      if (!md) continue;
      const mins = md.entries.reduce((s, e) => s + (Number(e.minutes) || 0), 0);
      syMins += mins;
      if (mins > 0 || md.participated) syActive++;
      if ((md.studies || 0) > syMaxStudies) syMaxStudies = md.studies;
    }

    els.syTotalHours.textContent = `${Math.floor(syMins / 60)} სთ`;
    els.syActiveMonths.textContent = String(syActive);
    els.syMaxStudies.textContent = String(syMaxStudies);
  }

  function renderSettings() {
    const p = state.profile;
    els.settingName.value = p.name || '';
    els.settingRole.value = p.role || 'publisher';
    els.settingCustomGoal.value = p.customGoal || 20;
    els.settingCountHours.checked = Boolean(p.countHoursForPublisher);
    els.settingElderName.value = p.elderName || '';

    els.customGoalGroup.classList.toggle('hidden', p.role !== 'custom');
    els.countHoursForPublisherGroup.classList.toggle('hidden', p.role !== 'publisher');
  }

  // Timer Logic
  function getElapsedMs() {
    if (!timerState.running || !timerState.startTime) return timerState.accumulatedMs || 0;
    return (timerState.accumulatedMs || 0) + (Date.now() - timerState.startTime);
  }

  function renderTimerUI() {
    const ms = getElapsedMs();
    const totalSec = Math.floor(ms / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    els.timerDisplay.textContent =
      `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const hasTime = ms >= 1000;
    els.timerStateBadge.classList.toggle('running', timerState.running);
    if (timerState.running) {
      els.timerStateBadge.textContent = 'მიმდინარეობს';
      els.timerStartPauseBtn.textContent = '⏸ პაუზა';
    } else if (hasTime) {
      els.timerStateBadge.textContent = 'დაპაუზებულია';
      els.timerStartPauseBtn.textContent = '▶ გაგრძელება';
    } else {
      els.timerStateBadge.textContent = 'მზადაა';
      els.timerStartPauseBtn.textContent = '▶ დაწყება';
    }

    els.timerSaveBtn.classList.toggle('hidden', !hasTime);
    els.timerResetBtn.classList.toggle('hidden', !hasTime);
  }

  function startTimerLoop() {
    clearInterval(timerInterval);
    if (timerState.running) {
      timerInterval = setInterval(renderTimerUI, 500);
    }
  }

  els.timerStartPauseBtn.addEventListener('click', () => {
    if (timerState.running) {
      timerState.accumulatedMs = getElapsedMs();
      timerState.running = false;
      timerState.startTime = null;
    } else {
      timerState.running = true;
      timerState.startTime = Date.now();
    }
    saveTimer();
    renderTimerUI();
    startTimerLoop();
  });

  els.timerResetBtn.addEventListener('click', () => {
    timerState = { running: false, startTime: null, accumulatedMs: 0 };
    saveTimer();
    clearInterval(timerInterval);
    renderTimerUI();
  });

  els.timerSaveBtn.addEventListener('click', () => {
    const ms = getElapsedMs();
    const totalMins = Math.max(1, Math.round(ms / 60000));
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const k = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
    const mData = getMonthData(k);

    mData.entries.push({
      id: String(Date.now()),
      date: dateStr,
      minutes: totalMins,
      note: 'ტაიმერით ჩაწერილი'
    });
    mData.participated = true;
    saveState();

    timerState = { running: false, startTime: null, accumulatedMs: 0 };
    saveTimer();
    clearInterval(timerInterval);

    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
    render();
    showToast(`შენახულია: ${formatMinutes(totalMins)}`);
  });

  // Entry Modal
  function openEntryModal(editId = null, entryType = 'field') {
    if (editId) {
      const mData = getMonthData();
      const entry = mData.entries.find(e => e.id === editId);
      if (!entry) return;
      const isCredit = entry.type === 'credit';
      els.entryModalTitle.textContent = isCredit ? 'კრედიტის რედაქტირება' : 'ჩანაწერის რედაქტირება';
      els.entryIdInput.value = entry.id;
      els.entryTypeInput.value = isCredit ? 'credit' : 'field';
      els.entryDateInput.value = entry.date;
      els.entryHoursInput.value = Math.floor(entry.minutes / 60);
      els.entryMinutesInput.value = entry.minutes % 60;
      els.entryNoteInput.value = entry.note || '';
      els.entryNoteInput.placeholder = isCredit
        ? 'მაგ: სამშენებლო პროექტი, LDC...'
        : 'მაგ: კარდაკარ, სტენდი, განმეორებითი';
      els.deleteEntryBtn.classList.remove('hidden');
    } else {
      const isCredit = entryType === 'credit';
      els.entryModalTitle.textContent = isCredit ? 'კრედიტის ჩაწერა' : 'საათების ჩაწერა';
      els.entryIdInput.value = '';
      els.entryTypeInput.value = isCredit ? 'credit' : 'field';
      const today = new Date();
      const useToday = today.getFullYear() === currentYear && today.getMonth() === currentMonth;
      const d = useToday ? today.getDate() : 1;
      els.entryDateInput.value = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      els.entryHoursInput.value = 1;
      els.entryMinutesInput.value = 0;
      els.entryNoteInput.value = '';
      els.entryNoteInput.placeholder = isCredit
        ? 'მაგ: სამშენებლო პროექტი, LDC...'
        : 'მაგ: კარდაკარ, სტენდი, განმეორებითი';
      els.deleteEntryBtn.classList.add('hidden');
    }
    els.entryModal.classList.remove('hidden');
  }

  function closeEntryModal() {
    els.entryModal.classList.add('hidden');
  }

  els.openAddModalBtn.addEventListener('click', () => openEntryModal(null, 'field'));
  els.openCreditModalBtn.addEventListener('click', () => openEntryModal(null, 'credit'));
  els.closeEntryModalBtn.addEventListener('click', closeEntryModal);
  els.entryModal.addEventListener('click', (e) => {
    if (e.target === els.entryModal) closeEntryModal();
  });

  els.entryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = els.entryIdInput.value;
    const type = els.entryTypeInput.value === 'credit' ? 'credit' : 'field';
    const date = els.entryDateInput.value;
    const h = Math.max(0, parseInt(els.entryHoursInput.value, 10) || 0);
    const m = Math.max(0, Math.min(59, parseInt(els.entryMinutesInput.value, 10) || 0));
    const totalMins = h * 60 + m;
    if (totalMins <= 0) {
      showToast('შეიყვანეთ დრო (მინიმუმ 1 წუთი)');
      return;
    }

    const note = els.entryNoteInput.value.trim();
    const targetMonthKey = date.slice(0, 7);

    if (id) {
      // Remove from old month if date changed
      const oldData = getMonthData();
      oldData.entries = oldData.entries.filter(x => x.id !== id);
    }

    const targetData = getMonthData(targetMonthKey);
    targetData.entries.push({
      id: id || String(Date.now()),
      type,
      date,
      minutes: totalMins,
      note
    });
    targetData.participated = true;

    const [y, mo] = targetMonthKey.split('-').map(Number);
    currentYear = y;
    currentMonth = mo - 1;

    saveState();
    closeEntryModal();
    render();
    showToast('ჩანაწერი შენახულია ✓');
  });

  els.deleteEntryBtn.addEventListener('click', () => {
    const id = els.entryIdInput.value;
    if (!id) return;
    const mData = getMonthData();
    mData.entries = mData.entries.filter(x => x.id !== id);
    saveState();
    closeEntryModal();
    render();
    showToast('ჩანაწერი წაიშალა');
  });

  // Quick +/- 1h adjustments for Hours and Credit
  function quickAdjustHours(type, deltaMins) {
    const mData = getMonthData();
    if (deltaMins > 0) {
      const today = new Date();
      const useToday = today.getFullYear() === currentYear && today.getMonth() === currentMonth;
      const d = useToday ? today.getDate() : 1;
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      mData.entries.push({
        id: String(Date.now()),
        type,
        date: dateStr,
        minutes: deltaMins,
        note: type === 'credit' ? 'სწრაფი კრედიტი' : 'სწრაფი ჩაწერა'
      });
      mData.participated = true;
    } else {
      let toRemove = Math.abs(deltaMins);
      for (let i = mData.entries.length - 1; i >= 0 && toRemove > 0; i--) {
        const e = mData.entries[i];
        const eType = e.type === 'credit' ? 'credit' : 'field';
        if (eType !== type) continue;
        if (e.minutes <= toRemove) {
          toRemove -= e.minutes;
          mData.entries.splice(i, 1);
        } else {
          e.minutes -= toRemove;
          toRemove = 0;
        }
      }
    }
    saveState();
    render();
  }

  els.hoursPlusBtn.addEventListener('click', () => quickAdjustHours('field', 60));
  els.hoursMinusBtn.addEventListener('click', () => quickAdjustHours('field', -60));
  els.creditPlusBtn.addEventListener('click', () => quickAdjustHours('credit', 60));
  els.creditMinusBtn.addEventListener('click', () => quickAdjustHours('credit', -60));

  // Studies & Participation
  els.studiesMinusBtn.addEventListener('click', () => {
    const mData = getMonthData();
    mData.studies = Math.max(0, (mData.studies || 0) - 1);
    saveState();
    render();
  });

  els.studiesPlusBtn.addEventListener('click', () => {
    const mData = getMonthData();
    mData.studies = (mData.studies || 0) + 1;
    saveState();
    render();
  });

  els.participatedCheckbox.addEventListener('change', (e) => {
    const mData = getMonthData();
    mData.participated = e.target.checked;
    saveState();
    render();
  });

  // Bottom Nav & Shortcuts
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  els.goToReportBtn.addEventListener('click', () => switchTab('tab-settings'));

  // Report & Share
  els.reportCommentInput.addEventListener('input', (e) => {
    const mData = getMonthData();
    mData.comment = e.target.value;
    saveState();
    els.reportPreviewText.textContent = buildReportText();
  });

  els.reportSentCheckbox.addEventListener('change', (e) => {
    const mData = getMonthData();
    mData.sent = e.target.checked;
    saveState();
    if (e.target.checked) showToast('მონიშნულია ჩაბარებულად ✓');
  });

  els.nativeShareBtn.addEventListener('click', async () => {
    const text = buildReportText();
    if (navigator.share) {
      try {
        await navigator.share({ title: 'მსახურების ანგარიში', text });
      } catch (err) {
        if (err.name !== 'AbortError') copyToClipboard(text);
      }
    } else {
      copyToClipboard(text);
    }
  });

  els.whatsappShareBtn.addEventListener('click', () => {
    const text = encodeURIComponent(buildReportText());
    window.open(`https://wa.me/?text=${text}`, '_blank');
  });

  els.copyReportBtn.addEventListener('click', () => {
    copyToClipboard(buildReportText());
  });

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      showToast('ანგარიში დაკოპირდა 📋');
    } catch {
      showToast('კოპირება ვერ მოხერხდა');
    }
  }

  // Settings
  els.settingRole.addEventListener('change', () => {
    els.customGoalGroup.classList.toggle('hidden', els.settingRole.value !== 'custom');
    els.countHoursForPublisherGroup.classList.toggle('hidden', els.settingRole.value !== 'publisher');
  });

  els.saveProfileBtn.addEventListener('click', () => {
    state.profile.name = els.settingName.value.trim();
    state.profile.role = els.settingRole.value;
    state.profile.customGoal = Math.max(1, parseInt(els.settingCustomGoal.value, 10) || 20);
    state.profile.countHoursForPublisher = els.settingCountHours.checked;
    state.profile.elderName = els.settingElderName.value.trim();
    saveState();
    render();
    showToast('პარამეტრები შენახულია ✓');
  });

  els.themeToggleBtn.addEventListener('click', () => {
    state.profile.darkMode = !state.profile.darkMode;
    saveState();
    applyTheme();
  });

  const INVITE_CONG_KEY = 'chemi_msaxureba_invite_cong';
  const inviteCongParam = (new URLSearchParams(window.location.search).get('cong') || '').trim();
  if (inviteCongParam) {
    try { localStorage.setItem(INVITE_CONG_KEY, inviteCongParam); } catch {}
  }
  function getActiveInviteCong() {
    try {
      return (inviteCongParam || localStorage.getItem(INVITE_CONG_KEY) || '').trim();
    } catch {
      return inviteCongParam;
    }
  }
  function updateWelcomeCongBadge() {
    const cong = (getActiveInviteCong() || state.userCongregation || state.congName || '').trim();
    if (els.welcomeCongBadge) {
      if (cong) {
        const hasKreb = /კრებ/i.test(cong);
        const congLabel = hasKreb
          ? (/ზე$/.test(cong) ? cong : `${cong}ზე`)
          : `${cong.replace(/[ი]$/, 'ი')}ს კრებაზე`;
        els.welcomeCongBadge.textContent = `🏛️ რეგისტრირდებით ${congLabel}`;
        els.welcomeCongBadge.classList.remove('hidden');
      } else {
        els.welcomeCongBadge.textContent = '🔐 შესვლა მხოლოდ Gmail-ით';
        els.welcomeCongBadge.classList.remove('hidden');
      }
    }
    if (els.showCongInfoBtn) {
      els.showCongInfoBtn.textContent = cong ? `🏛️ ${cong}` : '🏛️ კრება';
    }
    if (els.headerCongBadge) {
      if (cong) {
        els.headerCongBadge.textContent = `🏛️ ${cong}`;
        els.headerCongBadge.classList.remove('hidden');
      } else {
        els.headerCongBadge.classList.add('hidden');
      }
    }
    if (els.welcomeBrowserHint && /WhatsApp|Viber|FBAN|FBAV|Instagram|Line|MicroMessenger|wv\)/i.test(navigator.userAgent || '')) {
      els.welcomeBrowserHint.style.borderWidth = '2px';
      els.welcomeBrowserHint.style.borderColor = '#f59e0b';
      els.welcomeBrowserHint.style.background = 'rgba(245, 158, 11, 0.22)';
    }
    document.title = cong ? `${cong} — ჩემი მსახურება` : 'ჩემი მსახურება';
  }
  updateWelcomeCongBadge();

  function buildShareAppPayload(overrideCong = '') {
    const baseUrl = 'https://chemi-msaxureba.web.app/';
    const customCong = (typeof overrideCong === 'string') ? overrideCong.trim() : '';
    const cong = (customCong || (state && state.congName) || getActiveInviteCong() || '').trim();
    const appUrl = cong
      ? `${baseUrl}?cong=${encodeURIComponent(cong)}&v=224`
      : `${baseUrl}?v=224`;
    const shareText = cong
      ? `გახსენი და დააყენე აპლიკაცია „ჩემი მსახურება“ (${cong}):`
      : 'გახსენი და დააყენე აპლიკაცია „ჩემი მსახურება“ ტელეფონში:';
    return { cong, appUrl, shareText };
  }

  async function shareAppWithNativePicker(overrideCong = '') {
    const { cong, appUrl, shareText } = buildShareAppPayload(overrideCong);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'ჩემი მსახურება', text: shareText, url: appUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    openShareAppModal(cong);
  }

  function openShareAppModal(overrideCong = '') {
    const { cong, appUrl, shareText } = buildShareAppPayload(overrideCong);
    if (els.shareAppCongHint) {
      if (cong) {
        els.shareAppCongHint.textContent = `🏛️ მოწვევის ბმული კრებისთვის: ${cong}`;
        els.shareAppCongHint.classList.remove('hidden');
      } else {
        els.shareAppCongHint.textContent = 'ℹ️ კრების დასახელება ჩაწერეთ ადმინის პანელში → „📢 კრება“, რომ ბმულში აისახოს.';
        els.shareAppCongHint.classList.remove('hidden');
      }
    }
    if (els.shareAppUrlInput) els.shareAppUrlInput.value = appUrl;
    if (els.shareAppWaLink) {
      els.shareAppWaLink.href = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + appUrl)}`;
    }
    if (els.shareAppTgLink) {
      els.shareAppTgLink.href = `https://t.me/share/url?url=${encodeURIComponent(appUrl)}&text=${encodeURIComponent(shareText)}`;
    }
    if (els.nativeShareAppBtn) {
      els.nativeShareAppBtn.classList.toggle('hidden', !navigator.share);
    }
    if (els.shareAppModal) els.shareAppModal.classList.remove('hidden');
  }

  if (els.shareAppTopBtn) els.shareAppTopBtn.addEventListener('click', () => shareAppWithNativePicker());
  if (els.shareAppBtn) els.shareAppBtn.addEventListener('click', () => shareAppWithNativePicker());
  if (els.closeShareAppModalBtn) {
    els.closeShareAppModalBtn.addEventListener('click', () => els.shareAppModal.classList.add('hidden'));
  }
  if (els.shareAppModal) {
    els.shareAppModal.addEventListener('click', (e) => {
      if (e.target === els.shareAppModal) els.shareAppModal.classList.add('hidden');
    });
  }
  if (els.copyShareAppUrlBtn) {
    els.copyShareAppUrlBtn.addEventListener('click', async () => {
      const appUrl = (els.shareAppUrlInput && els.shareAppUrlInput.value) || 'https://chemi-msaxureba.web.app/';
      try {
        await navigator.clipboard.writeText(appUrl);
        showToast('აპლიკაციის ბმული დაკოპირდა 📋');
      } catch {
        if (els.shareAppUrlInput) {
          els.shareAppUrlInput.select();
          document.execCommand('copy');
          showToast('აპლიკაციის ბმული დაკოპირდა 📋');
        }
      }
    });
  }
  if (els.nativeShareAppBtn) {
    els.nativeShareAppBtn.addEventListener('click', async () => {
      const urlVal = (els.shareAppUrlInput && els.shareAppUrlInput.value) || '';
      const { appUrl, shareText } = buildShareAppPayload();
      const finalUrl = urlVal || appUrl;
      if (!navigator.share) return;
      try {
        await navigator.share({ title: 'ჩემი მსახურება', text: shareText, url: finalUrl });
      } catch {}
    });
  }

  if (els.resetBiblePlanBtn) {
    els.resetBiblePlanBtn.addEventListener('click', () => {
      if (!confirm('ნამდვილად გსურთ ბიბლიის კითხვის გეგმის განულება და ახლიდან არჩევა?')) return;
      state.biblePlan = {
        years: 1,
        currentDay: 1,
        startDate: getTodayIsoLocal(),
        startOffset: 0,
        doneDays: {},
        planPicked: false
      };
      bpForceShowYears = true;
      bpShowAllBooks = false;
      bpSelectedBookIdx = null;
      bpSelectedChapNum = null;
      saveState();
      renderProgram();
      showToast('ბიბლიის კითხვის გეგმა განულდა 🔄');
    });
  }

  // Backup Export / Import
  els.exportBackupBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chemi-msaxureba-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ასლი ჩამოტვირთულია');
  });

  els.importBackupInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported || typeof imported !== 'object' || !imported.months) {
          throw new Error('Invalid format');
        }
        state = {
          ...defaultState(),
          ...imported,
          profile: { ...defaultState().profile, ...(imported.profile || {}) }
        };
        saveState();
        render();
        showToast('მონაცემები აღდგენილია ✓');
      } catch {
        showToast('ფაილი დაზიანებულია ან არასწორია');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  const SAVED_PHONE_KEY = 'chemi_msaxureba_saved_phone';
  function getSavedPhone() {
    try {
      return String(localStorage.getItem(SAVED_PHONE_KEY) || '').trim();
    } catch {
      return '';
    }
  }
  function setSavedPhone(phone) {
    const clean = String(phone || '').trim().slice(0, 40);
    if (!clean) return;
    try { localStorage.setItem(SAVED_PHONE_KEY, clean); } catch {}
  }
  function extractPhoneFromEmail(email) {
    const em = String(email || '').trim().toLowerCase();
    const mPc = em.match(/^pc_(\d{6,})_[a-z0-9]+@chemi-msaxureba\.app$/);
    if (mPc) return mPc[1];
    const mPin = em.match(/^p(\d{6,})@chemi-msaxureba\.app$/);
    if (mPin) return mPin[1];
    return '';
  }
  function prefillWelcomePhoneInputs() {
    const ph = String((state.profile && state.profile.phone) || getSavedPhone() || '').trim();
    if (!ph) return;
    const codePhEl = document.getElementById('welcomePersonalCodePhoneInput');
    const pinPhEl = document.getElementById('welcomePhoneInput');
    if (codePhEl && !codePhEl.value.trim()) codePhEl.value = ph;
    if (pinPhEl && !pinPhEl.value.trim()) pinPhEl.value = ph;
  }

  // Welcome Modal for First-Time Users
  prefillWelcomePhoneInputs();
  if (!state.profile.name) {
    els.welcomeModal.classList.remove('hidden');
  }

  if (els.welcomeForm) {
    els.welcomeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile.name = els.welcomeNameInput.value.trim();
      state.profile.role = els.welcomeRoleSelect.value;
      saveState();
      els.welcomeModal.classList.add('hidden');
      render();
      showToast('კეთილი იყოს თქვენი მობრძანება!');
    });
  }

  // PWA Install Prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    els.installBtn.classList.remove('hidden');
  });

  els.installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    els.installBtn.classList.add('hidden');
  });

  // Register Service Worker
  let swRegistration = null;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
      swRegistration = reg;
      reg.update().catch(() => {});
    }).catch(() => {});
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // Territory Maps
  let pendingFrontImage = '';
  let pendingBackImage = '';

  function getMapImages(m) {
    return {
      front: m.frontImage || m.imageData || '',
      back: m.backImage || ''
    };
  }

  function renderMaps() {
    const maps = (state.maps || []).filter(m => !m.linkedTerrId);
    if (maps.length === 0) {
      els.mapsList.innerHTML = `
        <div class="empty-state">
          <p>სამქადაგებლო რუკები ჯერ არ არის დამატებული.</p>
          <p class="muted-small" style="margin-top:6px;">დააჭირეთ „+ რუკის ჩასმა“-ს და ატვირთეთ უბნის წინა და უკანა მხარე.</p>
        </div>`;
      return;
    }

    els.mapsList.innerHTML = maps.map(m => {
      const { front, back } = getMapImages(m);
      let imgsHtml = '';
      if (front || back) {
        const isSingle = !(front && back);
        const frontBox = front
          ? `<div class="map-thumb-box">
               <span class="map-thumb-label">წინა</span>
               <img class="map-thumb" src="${front}" alt="${escapeHtml(m.title)} წინა" data-view-id="${m.id}" data-side="front">
             </div>`
          : '';
        const backBox = back
          ? `<div class="map-thumb-box">
               <span class="map-thumb-label">უკანა</span>
               <img class="map-thumb" src="${back}" alt="${escapeHtml(m.title)} უკანა" data-view-id="${m.id}" data-side="back">
             </div>`
          : '';
        imgsHtml = `<div class="map-thumbs-grid ${isSingle ? 'single' : ''}">${frontBox}${backBox}</div>`;
      }

      const noteHtml = m.note ? `<div class="map-card-note">${escapeHtml(m.note)}</div>` : '';
      const statusBadge = m.done
        ? `<span class="state-badge running">დასრულებული ✓</span>`
        : `<span class="state-badge">აქტიური</span>`;
      const linkBtn = m.link
        ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(m.link)}" target="_blank" rel="noopener">📍 რუკაზე ნახვა</a>`
        : '';

      return `
        <div class="map-card terr-available">
          ${imgsHtml}
          <div class="map-card-body">
            <div class="map-card-top">
              <div class="map-card-title">${escapeHtml(m.title)}</div>
              ${statusBadge}
            </div>
            ${noteHtml}
            <div class="map-card-actions">
              ${linkBtn}
              <button class="btn btn-sm btn-secondary" type="button" data-toggle-id="${m.id}">
                ${m.done ? '↩️ გააქტიურება' : '✓ დასრულება'}
              </button>
              <button class="btn btn-sm btn-ghost" type="button" data-edit-id="${m.id}">✏️ შეცვლა</button>
            </div>
            ${renderHousesSection(m)}
          </div>
        </div>`;
    }).join('');

    els.mapsList.querySelectorAll('[data-view-id]').forEach(el => {
      el.addEventListener('click', () => {
        const m = state.maps.find(x => x.id === el.dataset.viewId);
        if (!m) return;
        const { front, back } = getMapImages(m);
        const side = el.dataset.side === 'back' ? 'back' : 'front';
        const src = side === 'back' ? back : front;
        if (!src) return;
        const imgs = [front, back].filter(Boolean);
        const startIdx = side === 'back' && front && back ? 1 : 0;
        openImageViewer(m.title, imgs, startIdx);
      });
    });

    els.mapsList.querySelectorAll('[data-toggle-id]').forEach(el => {
      el.addEventListener('click', () => {
        const m = state.maps.find(x => x.id === el.dataset.toggleId);
        if (!m) return;
        m.done = !m.done;
        saveState();
        renderMaps();
      });
    });

    els.mapsList.querySelectorAll('[data-edit-id]').forEach(el => {
      el.addEventListener('click', () => openMapModal(el.dataset.editId));
    });

    els.mapsList.querySelectorAll('[data-add-houses-id]').forEach(el => {
      el.addEventListener('click', () => openAddHousesModal(el.dataset.addHousesId));
    });

    els.mapsList.querySelectorAll('[data-house-id]').forEach(el => {
      el.addEventListener('click', () => openHouseActionModal(el.dataset.mapId, el.dataset.houseId));
    });
  }

  function openMapModal(editId = null) {
    if (editId) {
      const m = state.maps.find(x => x.id === editId);
      if (!m) return;
      const { front, back } = getMapImages(m);
      els.mapModalTitle.textContent = 'რუკის რედაქტირება';
      els.mapIdInput.value = m.id;
      els.mapTitleInput.value = m.title;
      els.mapLinkInput.value = m.link || '';
      els.mapNoteInput.value = m.note || '';
      pendingFrontImage = front;
      pendingBackImage = back;
      els.deleteMapBtn.classList.remove('hidden');
    } else {
      els.mapModalTitle.textContent = 'რუკის ჩასმა';
      els.mapIdInput.value = '';
      els.mapTitleInput.value = '';
      els.mapLinkInput.value = '';
      els.mapNoteInput.value = '';
      pendingFrontImage = '';
      pendingBackImage = '';
      els.deleteMapBtn.classList.add('hidden');
    }
    updateMapPreviewUI();
    els.mapModal.classList.remove('hidden');
  }

  function updateMapPreviewUI() {
    if (pendingFrontImage) {
      els.mapFrontPreview.src = pendingFrontImage;
      els.mapFrontPreviewWrap.classList.remove('hidden');
    } else {
      els.mapFrontPreview.src = '';
      els.mapFrontPreviewWrap.classList.add('hidden');
    }

    if (pendingBackImage) {
      els.mapBackPreview.src = pendingBackImage;
      els.mapBackPreviewWrap.classList.remove('hidden');
    } else {
      els.mapBackPreview.src = '';
      els.mapBackPreviewWrap.classList.add('hidden');
    }
  }

  function closeMapModal() {
    els.mapModal.classList.add('hidden');
  }

  function compressMapImage(file, maxDim = 1200, startQuality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const longest = Math.max(img.width, img.height);
          const scale = longest > maxDim ? maxDim / longest : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let q = startQuality;
          let out = canvas.toDataURL('image/jpeg', q);
          while (out.length > 750000 && q > 0.35) {
            q -= 0.15;
            out = canvas.toDataURL('image/jpeg', q);
          }
          resolve(out);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  els.addMapBtn.addEventListener('click', () => {
    if (!window.CloudSync || !window.CloudSync.hasAdminPerm('territories')) {
      showToast('უბნის შექმნის უფლება არ გაქვთ');
      return;
    }
    openMapModal();
  });
  els.closeMapModalBtn.addEventListener('click', closeMapModal);
  els.mapModal.addEventListener('click', (e) => {
    if (e.target === els.mapModal) closeMapModal();
  });

  els.mapFrontImageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      pendingFrontImage = await compressMapImage(file);
      updateMapPreviewUI();
    } catch {
      showToast('წინა ფოტოს ჩატვირთვა ვერ მოხერხდა');
    }
    e.target.value = '';
  });

  els.mapBackImageInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      pendingBackImage = await compressMapImage(file);
      updateMapPreviewUI();
    } catch {
      showToast('უკანა ფოტოს ჩატვირთვა ვერ მოხერხდა');
    }
    e.target.value = '';
  });

  els.removeFrontImageBtn.addEventListener('click', () => {
    pendingFrontImage = '';
    updateMapPreviewUI();
  });

  els.removeBackImageBtn.addEventListener('click', () => {
    pendingBackImage = '';
    updateMapPreviewUI();
  });

  els.mapForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = els.mapIdInput.value;
    if (!id && (!window.CloudSync || !window.CloudSync.hasAdminPerm('territories'))) {
      showToast('უბნის შექმნის უფლება არ გაქვთ');
      return;
    }
    const title = els.mapTitleInput.value.trim();
    if (!title) return;

    const item = {
      id: id || String(Date.now()),
      title,
      frontImage: pendingFrontImage,
      backImage: pendingBackImage,
      link: els.mapLinkInput.value.trim(),
      note: els.mapNoteInput.value.trim(),
      done: false
    };

    if (id) {
      const idx = state.maps.findIndex(x => x.id === id);
      if (idx !== -1) {
        item.done = state.maps[idx].done;
        item.houses = state.maps[idx].houses || [];
        state.maps[idx] = item;
      }
    } else {
      item.houses = [];
      state.maps.unshift(item);
    }

    try {
      saveState();
      closeMapModal();
      renderMaps();
      showToast('რუკა შენახულია 🗺️');
    } catch {
      showToast('მეხსიერება სავსეა — სცადეთ უფრო მცირე ფოტო');
    }
  });

  els.deleteMapBtn.addEventListener('click', () => {
    const id = els.mapIdInput.value;
    if (!id) return;
    state.maps = state.maps.filter(x => x.id !== id);
    saveState();
    closeMapModal();
    renderMaps();
    showToast('რუკა წაიშალა');
  });

  let viewerScale = 1;
  let viewerImages = [];
  let viewerIndex = 0;
  let viewerBaseTitle = 'უბნის რუკა';

  function setViewerScale(scale) {
    viewerScale = Math.min(4, Math.max(0.5, scale));
    if (!els.mapViewerImg) return;
    if (viewerScale === 1) {
      els.mapViewerImg.style.width = '';
      els.mapViewerImg.style.maxWidth = '';
      els.mapViewerImg.style.maxHeight = '';
    } else {
      els.mapViewerImg.style.width = `${Math.round(viewerScale * 100)}%`;
      els.mapViewerImg.style.maxWidth = 'none';
      els.mapViewerImg.style.maxHeight = 'none';
    }
  }

  function renderViewerFrame() {
    if (!viewerImages.length) return;
    setViewerScale(1);
    els.mapViewerImg.src = viewerImages[viewerIndex];
    const multi = viewerImages.length > 1;
    els.mapViewerTitle.textContent = multi
      ? `${viewerBaseTitle} (${viewerIndex + 1}/${viewerImages.length})`
      : viewerBaseTitle;
    if (els.viewerPrevBtn) els.viewerPrevBtn.classList.toggle('hidden', !multi);
    if (els.viewerNextBtn) els.viewerNextBtn.classList.toggle('hidden', !multi);
    if (els.viewerPageCounter) {
      els.viewerPageCounter.textContent = `${viewerIndex + 1}/${viewerImages.length}`;
      els.viewerPageCounter.classList.toggle('hidden', !multi);
    }
  }

  function openImageViewer(title, images, startIndex = 0) {
    const list = (Array.isArray(images) ? images : [images]).filter(Boolean);
    if (!list.length) return;
    viewerBaseTitle = title || 'უბნის რუკა';
    viewerImages = list;
    viewerIndex = Math.max(0, Math.min(startIndex, list.length - 1));
    renderViewerFrame();
    els.mapViewerModal.classList.remove('hidden');
  }

  function stepViewer(delta) {
    if (viewerImages.length <= 1) return;
    viewerIndex = (viewerIndex + delta + viewerImages.length) % viewerImages.length;
    renderViewerFrame();
  }

  if (els.viewerPrevBtn) els.viewerPrevBtn.addEventListener('click', () => stepViewer(-1));
  if (els.viewerNextBtn) els.viewerNextBtn.addEventListener('click', () => stepViewer(1));

  // Touch swipe left/right inside fullscreen viewer when not zoomed
  let viewerTouchStartX = 0;
  const viewerBodyEl = els.mapViewerModal ? els.mapViewerModal.querySelector('.viewer-body') : null;
  if (viewerBodyEl) {
    viewerBodyEl.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) viewerTouchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewerBodyEl.addEventListener('touchend', (e) => {
      if (viewerScale !== 1 || viewerImages.length <= 1 || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - viewerTouchStartX;
      if (Math.abs(dx) > 45) stepViewer(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  if (els.viewerZoomInBtn) {
    els.viewerZoomInBtn.addEventListener('click', () => setViewerScale(viewerScale + 0.5));
  }
  if (els.viewerZoomOutBtn) {
    els.viewerZoomOutBtn.addEventListener('click', () => setViewerScale(viewerScale - 0.5));
  }
  if (els.viewerDownloadBtn) {
    els.viewerDownloadBtn.addEventListener('click', () => {
      if (!els.mapViewerImg || !els.mapViewerImg.src) return;
      const a = document.createElement('a');
      a.href = els.mapViewerImg.src;
      const safeName = (els.mapViewerTitle.textContent || 'image').replace(/[^\w\u10A0-\u10FF-]+/g, '_');
      a.download = `${safeName}.jpg`;
      a.click();
      showToast('ფოტო გადმოიწერა ⬇️');
    });
  }

  els.closeMapViewerBtn.addEventListener('click', () => {
    setViewerScale(1);
    els.mapViewerModal.classList.add('hidden');
  });

  // Territory House Numbers & Action Menu
  const HOUSE_STATUS_LABELS = {
    visited: '✅ უკვე ვიყავი',
    not_home: '🚪 არ იყო',
    interested: '⭐ განმეორებითი',
    not_interested: '😐 არ აინტერესებს',
    dnc: '🚫 არ შემაწუხოთ'
  };

  function renderHousesSection(m) {
    const houses = (m.houses || []).filter(h => !h.isTerrComment);
    const baseCounts = {};
    for (const h of houses) {
      const b = extractBaseNumber(h.num);
      baseCounts[b] = (baseCounts[b] || 0) + 1;
    }

    const groupColorMap = {};
    let nextGroupIdx = 0;
    for (const h of houses) {
      const b = extractBaseNumber(h.num);
      if (baseCounts[b] > 1 && groupColorMap[b] === undefined) {
        groupColorMap[b] = `group-c${nextGroupIdx % 6}`;
        nextGroupIdx++;
      }
    }

    const listHtml = houses.length === 0
      ? `<p class="muted-small">ნომრები ჯერ არ არის ჩაწერილი.</p>`
      : `<div class="houses-list">
          ${houses.map(h => {
            const subParts = [];
            if (h.name) subParts.push(`👤 ${escapeHtml(h.name)}`);
            if (h.note) subParts.push(escapeHtml(h.note));
            if (h.geo) subParts.push('📍');
            const subHtml = subParts.length > 0 ? `<div class="house-sub">${subParts.join(' • ')}</div>` : '';
            const statusClass = h.status ? `status-${h.status}` : '';
            const groupedClass = groupColorMap[extractBaseNumber(h.num)] || '';
            const pillHtml = h.status && HOUSE_STATUS_LABELS[h.status]
              ? `<span class="house-status-pill">${HOUSE_STATUS_LABELS[h.status]}</span>`
              : `<span class="house-status-pill">⋮</span>`;
            return `
              <div class="house-row ${statusClass} ${groupedClass}" data-map-id="${m.id}" data-house-id="${h.id}">
                <div class="house-row-left">
                  <div class="house-num">🏠 № ${escapeHtml(h.num)}</div>
                  ${subHtml}
                </div>
                ${pillHtml}
              </div>`;
          }).join('')}
        </div>`;

    return `
      <div class="houses-section">
        <div class="houses-header">
          <span class="muted-label">🏠 ნომრები (${houses.length})</span>
          <button class="btn btn-sm btn-primary" type="button" data-add-houses-id="${m.id}">+ ნომრები</button>
        </div>
        ${listHtml}
      </div>`;
  }

  function findTerritoryObj(mapId) {
    const local = (state.maps || []).find(x => x.id === mapId);
    if (local) return { obj: local, source: 'local' };
    const assigned = (assignedTerritories || []).find(x => x.id === mapId);
    if (assigned) return { obj: assigned, source: 'assigned' };
    const adminT = (adminTerritoriesCache || []).find(x => x.id === mapId);
    if (adminT) return { obj: adminT, source: 'admin' };
    return null;
  }

  async function persistTerritoryHouses(found) {
    if (!found) return;
    if (found.source === 'local') {
      saveState();
      renderMaps();
    } else if (found.source === 'assigned') {
      renderAssignedMaps();
      try {
        await window.CloudSync.updateAssignedTerritoryHouses(found.obj.id, found.obj.houses || []);
      } catch (err) {
        showToast('შენახვა ვერ მოხერხდა: ' + (err.message || ''));
      }
    } else if (found.source === 'admin') {
      try {
        await window.CloudSync.saveTerritory({ houses: found.obj.houses || [] }, found.obj.id);
        await loadAdminTerritories();
      } catch (err) {
        showToast('ადმინის შენახვა ვერ მოხერხდა: ' + (err.message || ''));
      }
    }
  }

  function openAddHousesModal(mapId) {
    els.addHousesMapId.value = mapId;
    els.singleHouseInput.value = '';
    els.rangeFromInput.value = '';
    els.rangeToInput.value = '';
    els.rangeFilterSelect.value = 'all';

    const found = findTerritoryObj(mapId);
    const houses = found && found.obj.houses ? found.obj.houses : [];
    if (houses.length > 0) {
      els.modalExistingHousesWrap.classList.remove('hidden');
      els.modalExistingHousesList.innerHTML = houses.map(h => `
        <div class="house-row ${h.status ? 'status-' + h.status : ''}" data-modal-house-id="${h.id}">
          <div class="house-row-left">
            <div class="house-num">🏠 № ${escapeHtml(h.num)}</div>
            ${h.note ? `<div class="house-sub">${escapeHtml(h.note)}</div>` : ''}
          </div>
          <span class="house-status-pill">${(h.status && HOUSE_STATUS_LABELS[h.status]) || '✏️'}</span>
        </div>
      `).join('');
      els.modalExistingHousesList.querySelectorAll('[data-modal-house-id]').forEach(row => {
        row.addEventListener('click', () => {
          els.addHousesModal.classList.add('hidden');
          openHouseActionModal(mapId, row.dataset.modalHouseId);
        });
      });
    } else {
      els.modalExistingHousesWrap.classList.add('hidden');
      els.modalExistingHousesList.innerHTML = '';
    }

    els.addHousesModal.classList.remove('hidden');
  }

  els.closeAddHousesModalBtn.addEventListener('click', () => els.addHousesModal.classList.add('hidden'));
  els.addHousesModal.addEventListener('click', (e) => {
    if (e.target === els.addHousesModal) els.addHousesModal.classList.add('hidden');
  });

  function buildHouseRange(fromVal, toVal, filter) {
    const out = [];
    if (isNaN(fromVal) || isNaN(toVal)) return out;
    let a = fromVal;
    let b = toVal;
    if (b < a) { const tmp = a; a = b; b = tmp; }
    if ((b - a) > 200) return out;
    for (let i = a; i <= b; i++) {
      if (filter === 'odd' && i % 2 === 0) continue;
      if (filter === 'even' && i % 2 !== 0) continue;
      out.push({ id: `${Date.now()}-${i}-${Math.random()}`, num: String(i), status: '', name: '', note: '', geo: '' });
    }
    return out;
  }

  els.addHousesForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const mapId = els.addHousesMapId.value;
    const found = findTerritoryObj(mapId);
    if (!found) return;
    const m = found.obj;
    if (!Array.isArray(m.houses)) m.houses = [];

    const single = els.singleHouseInput.value.trim();
    const fromVal = parseInt(els.rangeFromInput.value, 10);
    const toVal = parseInt(els.rangeToInput.value, 10);
    const filter = els.rangeFilterSelect.value;

    let added = 0;
    if (single) {
      m.houses.push({ id: `${Date.now()}-${Math.random()}`, num: single, status: '', name: '', note: '', geo: '' });
      added++;
    } else {
      const generated = buildHouseRange(fromVal, toVal, filter);
      if (generated.length > 0) {
        m.houses.push(...generated);
        added = generated.length;
      } else {
        showToast('ჩაწერეთ ნომერი ან სწორი დიაპაზონი');
        return;
      }
    }

    els.addHousesModal.classList.add('hidden');
    await persistTerritoryHouses(found);
    showToast(`დაემატა ${added} ნომერი 🏠`);
  });

  let activeHouseCtx = { mapId: null, houseId: null };

  function openHouseActionModal(mapId, houseId) {
    const found = findTerritoryObj(mapId);
    if (!found) return;
    const m = found.obj;
    const h = (m.houses || []).find(x => x.id === houseId);
    if (!h) return;

    activeHouseCtx = { mapId, houseId };
    els.houseActionTitle.textContent = `🏠 № ${h.num}`;

    const metaParts = [];
    if (h.status && HOUSE_STATUS_LABELS[h.status]) metaParts.push(HOUSE_STATUS_LABELS[h.status]);
    if (h.name) metaParts.push(`სახელი: ${h.name}`);
    if (h.note) metaParts.push(`შენიშვნა: ${h.note}`);
    if (metaParts.length > 0) {
      els.houseCurrentMeta.textContent = metaParts.join(' • ');
      els.houseCurrentMeta.classList.remove('hidden');
    } else {
      els.houseCurrentMeta.classList.add('hidden');
    }

    els.houseGeoInput.value = h.geo || '';
    if (h.geo) {
      const mapUrl = h.geo.startsWith('http')
        ? h.geo
        : `https://maps.google.com/?q=${encodeURIComponent(h.geo)}`;
      els.houseOpenGeoLink.href = mapUrl;
      els.houseGeoActionsRow.classList.remove('hidden');
    } else {
      els.houseGeoActionsRow.classList.add('hidden');
    }

    els.houseActionModal.classList.remove('hidden');
  }

  els.saveHouseGeoBtn.addEventListener('click', async () => {
    const found = findTerritoryObj(activeHouseCtx.mapId);
    if (!found) return;
    const m = found.obj;
    const h = (m.houses || []).find(x => x.id === activeHouseCtx.houseId);
    if (!h) return;
    h.geo = els.houseGeoInput.value.trim();
    openHouseActionModal(m.id, h.id);
    await persistTerritoryHouses(found);
    showToast(h.geo ? 'ლოკაცია შენახულია 📍' : 'ლოკაცია წაიშალა');
  });

  els.shareHouseGeoBtn.addEventListener('click', async () => {
    const found = findTerritoryObj(activeHouseCtx.mapId);
    if (!found) return;
    const m = found.obj;
    const h = (m.houses || []).find(x => x.id === activeHouseCtx.houseId);
    if (!h || !h.geo) return;
    const mapUrl = h.geo.startsWith('http')
      ? h.geo
      : `https://maps.google.com/?q=${encodeURIComponent(h.geo)}`;
    const text = `📍 ${m.title} — № ${h.num}\n${h.note ? h.note + '\n' : ''}${mapUrl}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `ლოკაცია — № ${h.num}`, text });
      } catch (err) {
        if (err.name !== 'AbortError') copyToClipboard(text);
      }
    } else {
      copyToClipboard(text);
    }
  });

  function closeHouseActionModal() {
    els.houseActionModal.classList.add('hidden');
  }

  els.closeHouseActionBtn.addEventListener('click', closeHouseActionModal);
  els.houseActionModal.addEventListener('click', (e) => {
    if (e.target === els.houseActionModal) closeHouseActionModal();
  });

  els.houseActionModal.querySelectorAll('[data-house-action]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const action = btn.dataset.houseAction;
      const found = findTerritoryObj(activeHouseCtx.mapId);
      if (!found) return;
      const m = found.obj;
      const hIdx = (m.houses || []).findIndex(x => x.id === activeHouseCtx.houseId);
      if (hIdx === -1) return;
      const h = m.houses[hIdx];

      if (action === 'visited' || action === 'not_home' || action === 'interested' || action === 'not_interested' || action === 'dnc') {
        h.status = h.status === action ? '' : action;
        closeHouseActionModal();
        await persistTerritoryHouses(found);
        showToast('სტატუსი განახლდა ✓');
      } else if (action === 'add_after') {
        closeHouseActionModal();
        openAddLetterModal(m.id, hIdx, h.num);
      } else if (action === 'note') {
        const val = prompt('შეიყვანეთ შენიშვნა:', h.note || '');
        if (val !== null) {
          h.note = val.trim();
          closeHouseActionModal();
          await persistTerritoryHouses(found);
        }
      } else if (action === 'geo') {
        if (navigator.geolocation) {
          showToast('მდებარეობის განსაზღვრა...');
          navigator.geolocation.getCurrentPosition(
            async (pos) => {
              const { latitude, longitude } = pos.coords;
              h.geo = `https://maps.google.com/?q=${latitude},${longitude}`;
              openHouseActionModal(m.id, h.id);
              await persistTerritoryHouses(found);
              showToast('გეოაღნიშვნა შენახულია 📍');
            },
            async () => {
              const manual = prompt('GPS ვერ ჩაირთო. ჩასვით Google Maps ბმული (სურვილისამებრ):', h.geo || '');
              if (manual !== null) {
                h.geo = manual.trim();
                openHouseActionModal(m.id, h.id);
                await persistTerritoryHouses(found);
              }
            },
            { enableHighAccuracy: true, timeout: 6000 }
          );
        }
      } else if (action === 'delete') {
        m.houses.splice(hIdx, 1);
        closeHouseActionModal();
        await persistTerritoryHouses(found);
        showToast('ნომერი წაიშალა');
      }
    });
  });

  // Congregation Meeting Program
  function getDefaultProgTab() {
    const day = new Date().getDay();
    return (day === 0 || day === 6) ? 'weekend' : 'midweek';
  }
  let activeProgTab = getDefaultProgTab();
  let lastProgAutoDay = new Date().toDateString();
  let hasActiveEventsBanner = false;

  function updateAnnouncementBannerVisibility() {
    if (!els.announcementBanner) return;
    const shouldShow = hasActiveEventsBanner && activeProgTab === 'announcements';
    els.announcementBanner.classList.toggle('hidden', !shouldShow);
    if (!shouldShow && els.announcementAudioPlayer && !els.announcementAudioPlayer.paused) {
      els.announcementAudioPlayer.pause();
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    const todayStr = new Date().toDateString();
    if (todayStr !== lastProgAutoDay) {
      lastProgAutoDay = todayStr;
      activeProgTab = getDefaultProgTab();
      renderProgram();
    }
  });

  function renderProgram() {
    const p = state.program || defaultState().program;
    if (els.progTabDaily) els.progTabDaily.classList.toggle('active', activeProgTab === 'daily');
    if (els.progTabAnnouncements) els.progTabAnnouncements.classList.toggle('active', activeProgTab === 'announcements');
    els.progTabMidweek.classList.toggle('active', activeProgTab === 'midweek');
    els.progTabWeekend.classList.toggle('active', activeProgTab === 'weekend');
    updateAnnouncementBannerVisibility();

    const blocks = [];
    if (p.weekTitle) {
      blocks.push(`<div class="muted-label" style="margin-bottom:2px;">📅 ${escapeHtml(p.weekTitle)}</div>`);
    }

    if (activeProgTab === 'daily') {
      const now = new Date();
      const y = now.getFullYear();
      const m = now.getMonth() + 1;
      const d = now.getDate();
      const todayIso = getTodayIsoLocal();
      const mName = MONTHS_KA[now.getMonth()] || '';
      const pad2 = (n) => String(n).padStart(2, '0');
      const wolUrl = `https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&alias=daily-text&date=${y}${pad2(m)}${pad2(d)}`;

      const WEEKDAYS_FULL_KA = ['კვირა', 'ორშაბათი', 'სამშაბათი', 'ოთხშაბათი', 'ხუთშაბათი', 'პარასკევი', 'შაბათი'];
      const dow = now.getDay();
      const diffToMon = dow === 0 ? -6 : 1 - dow;
      const weekMonday = new Date(y, now.getMonth(), d + diffToMon);
      const todayMid = new Date(y, now.getMonth(), d).getTime();

      let doneWeekCount = 0;
      let missedWeekCount = 0;
      const dayRows = [];
      for (let i = 0; i < 7; i++) {
        const dt = new Date(weekMonday.getFullYear(), weekMonday.getMonth(), weekMonday.getDate() + i);
        const dy = dt.getFullYear();
        const dm = dt.getMonth() + 1;
        const dd = dt.getDate();
        const iso = `${dy}-${String(dm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`;
        const dmName = MONTHS_KA[dt.getMonth()] || '';
        const isDone = Boolean(state.dailyTextDone && state.dailyTextDone[iso]);
        const isToday = iso === todayIso;
        const isPast = dt.getTime() < todayMid;
        const isMissed = !isDone && isPast;
        if (isDone) doneWeekCount++;
        if (isMissed) missedWeekCount++;
        const rowCls = isDone ? 'done' : (isToday ? 'today' : (isMissed ? 'missed' : 'future'));
        const statusTag = isDone
          ? '<span class="dt-tag done">წაკითხულია</span>'
          : (isToday
            ? '<span class="dt-tag today">დღეს</span>'
            : (isMissed ? '<span class="dt-tag missed">გამოგრჩათ</span>' : ''));
        const dayWolUrl = `https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&alias=daily-text&date=${dy}${pad2(dm)}${pad2(dd)}`;
        dayRows.push(`
          <div class="dt-week-row ${rowCls}">
            <a class="dt-week-link" href="${dayWolUrl}" rel="noopener" title="გახსნა JW Library-ში">
              <span class="dt-week-day">${WEEKDAYS_FULL_KA[dt.getDay()]}</span>
              <span class="dt-week-date">${dd} ${escapeHtml(dmName)}</span>
              ${statusTag}
            </a>
            <button type="button" class="dt-week-check ${isDone ? 'checked' : ''}" data-daily-toggle="${iso}" aria-label="${WEEKDAYS_FULL_KA[dt.getDay()]} მონიშვნა" title="${isDone ? 'წაკითხულია (მოხსნა)' : 'მონიშვნა წაკითხულად'}">
              ${isDone ? '✓' : ''}
            </button>
          </div>`);
      }

      const weekStartLbl = `${weekMonday.getDate()} ${MONTHS_KA[weekMonday.getMonth()] || ''}`;
      const weekEndDate = new Date(weekMonday.getFullYear(), weekMonday.getMonth(), weekMonday.getDate() + 6);
      const weekEndLbl = `${weekEndDate.getDate()} ${MONTHS_KA[weekEndDate.getMonth()] || ''}`;
      const summaryHtml = missedWeekCount > 0
        ? `⚠️ გამოგრჩათ <strong>${missedWeekCount} დღე</strong> • წაკითხულია <strong>${doneWeekCount}/7</strong>`
        : `✅ კვირის გეგმა: <strong>${doneWeekCount}/7</strong> წაკითხულია`;

      const dailyNoteHtml = (state.dailyNote || '').trim()
        ? `<div class="dt-admin-note">📝 ${escapeHtml(state.dailyNote.trim())}</div>`
        : '';
      blocks.push(`
        <div class="bp-card" style="gap:10px;">
          <div class="bp-head-row">
            <div class="bp-title">☀️ წმინდა წერილების განხილვა</div>
            <span class="bp-plan-pill">${d} ${escapeHtml(mName)}, ${y}</span>
          </div>
          ${dailyNoteHtml}
          <div style="display:flex;">
            <a class="btn btn-primary btn-full dt-today-btn" href="${wolUrl}" rel="noopener" style="text-align:center; text-decoration:none;">☀️ დღევანდელი მუხლი</a>
          </div>
          <div class="dt-week-box">
            <div class="dt-week-head">
              <span>📅 კვირის გეგმა (${escapeHtml(weekStartLbl)} – ${escapeHtml(weekEndLbl)})</span>
            </div>
            <div class="dt-week-summary ${missedWeekCount > 0 ? 'has-missed' : ''}">${summaryHtml}</div>
            <div class="dt-week-list">${dayRows.join('')}</div>
          </div>
        </div>`);
    } else if (activeProgTab === 'announcements') {
      const canEditAnn = Boolean(window.CloudSync && (window.CloudSync.hasAdminPerm('congregation') || window.CloudSync.hasAdminPerm('announcements')));
      const allList = Array.isArray(currentAnnouncementsList) ? currentAnnouncementsList : [];
      // Show ONLY regular/temporary announcements here (scheduled events with expiresAt appear in top "მომავალი ღონისძიებები" box)
      const regularList = allList.filter(a => !a.expiresAt && !a.hideHeaderDate);
      const headerRowHtml = `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
          <span style="font-size:0.86rem; font-weight:800; color:var(--text);">📢 კრების განცხადებები</span>
          ${canEditAnn ? `<button type="button" class="btn btn-sm btn-primary" data-open-announcement-new>➕ ახალი განცხადება</button>` : ''}
        </div>`;
      if (regularList.length > 0) {
        const cardsHtml = regularList.map(a => {
          const createdDt = a.createdAt ? new Date(a.createdAt) : null;
          const dateLbl = a.customHeader || ((createdDt && !isNaN(createdDt.getTime()))
            ? `${createdDt.getDate()} ${MONTHS_KA[createdDt.getMonth()] || ''}`
            : '');
          const actionsHtml = canEditAnn
            ? `<div class="ann-item-actions">
                 <button type="button" class="btn btn-sm btn-secondary" data-edit-ann-id="${escapeHtml(a.id)}" title="შესწორება">✏️</button>
                 <button type="button" class="btn btn-sm btn-danger" data-del-ann-id="${escapeHtml(a.id)}" title="ამ განცხადების წაშლა">🗑️</button>
               </div>`
            : '';
          return `
            <div class="ann-item-card">
              <div class="ann-item-head">
                <span class="ann-item-date">📢 ${escapeHtml(dateLbl)}</span>
              </div>
              ${a.text ? `<div class="announcement-text" style="white-space:pre-wrap; font-size:0.86rem;">${escapeHtml(a.text)}</div>` : ''}
              ${a.image ? `<img class="announcement-img" src="${escapeHtml(a.image)}" alt="განცხადების ფოტო" data-prog-ann-img>` : ''}
              ${a.audio ? `<audio class="ann-audio-player" controls src="${escapeHtml(a.audio)}"></audio>` : ''}
              ${a.file && a.file.data ? renderAnnouncementFileCardHtml(a.file) : ''}
              ${actionsHtml}
            </div>`;
        }).join('');
        blocks.push(`${headerRowHtml}<div class="ann-cards-grid ${regularList.length === 1 ? 'single' : ''}">${cardsHtml}</div>`);
      } else {
        blocks.push(`
          ${headerRowHtml}
          <div class="bp-card" style="gap:8px; align-items:center; text-align:center;">
            <p class="muted-small" style="margin:0;">დროებითი განცხადებები ჯერ არ არის.</p>
          </div>`);
      }
    } else if (activeProgTab === 'midweek') {
      const sec = getProgramSections(p);
      const hasAny = [...sec.top, ...sec.treasures, ...sec.ministry, ...sec.living].some(r => r.label || r.value || r.value2);
      if (hasAny) {
        const ROW_COLOR_CLASS = {
          purple: 'mw-purple',
          blue: 'mw-color-blue',
          green: 'mw-color-green',
          red: 'mw-color-red',
          orange: 'mw-color-orange'
        };
        const normMwLbl = (s) => String(s || '').trim().replace(/:+$/, '').toLowerCase();
        const stripTrailColon = (s) => String(s || '').trim().replace(/:+$/, '');
        const getAssignGroupCls = (lbl) => {
          const t = String(lbl || '');
          if (t.includes('საუბრის წამოწყება')) return 'mw-grp-amber';
          if (t.includes('ინტერესის გაღვივება')) return 'mw-grp-blue';
          if (t.includes('მრწამს')) return 'mw-grp-green';
          return '';
        };
        const isChairOrPrayerLabel = (s) => /თავმჯდომარე|ლოცვა|სიღრმეები|მოხსენება/i.test(normMwLbl(s));
        const renderMwSection = (rows, isMinistry = false) => {
          const list = Array.isArray(rows) ? rows : [];
          const html = [];
          for (let i = 0; i < list.length; i++) {
            const r = list[i];
            const isChairPrayer = isChairOrPrayerLabel(r.label);
            const effRoom = isChairPrayer ? '' : (r.room || (r.purple ? 'class2' : ''));
            const effColor = r.color || (r.purple ? 'purple' : '');
            const colorCls = ROW_COLOR_CLASS[effColor] || '';
            const nxt = list[i + 1];
            const nxtIsChairPrayer = nxt ? isChairOrPrayerLabel(nxt.label) : false;
            const nxtRoom = (nxt && !nxtIsChairPrayer) ? (nxt.room || (nxt.purple ? 'class2' : '')) : '';
            const sameLbl = nxt && !isChairPrayer && normMwLbl(r.label) && normMwLbl(r.label) === normMwLbl(nxt.label);

            // Merge consecutive Class 1 + Class 2 rows with the same assignment label into one unified cell
            if (sameLbl && ((effRoom === 'class1' && nxtRoom === 'class2') || (effRoom === 'class2' && nxtRoom === 'class1'))) {
              const c1 = effRoom === 'class1' ? r : nxt;
              const c2 = effRoom === 'class2' ? r : nxt;
              const isHiddenPair = isMinistry && c1.hidden && c2.hidden;
              if (isHiddenPair) {
                i++;
                continue;
              }
              const c1Color = ROW_COLOR_CLASS[c1.color || (c1.purple ? 'purple' : '')] || '';
              const c2Color = ROW_COLOR_CLASS[c2.color || (c2.purple ? 'purple' : '')] || 'mw-purple';
              const heading = stripTrailColon(c1.label || c2.label);
              const isBibleRead = /ბიბლიის კითხვა/i.test(heading);
              const grpCls = c1.cardColor ? `mw-grp-${c1.cardColor}` : (isBibleRead ? 'mw-grp-blue' : getAssignGroupCls(heading));
              if (isMinistry || isBibleRead) {
                const c1v1 = (c1.value || '').trim();
                const c1v2 = (c1.partner || '').trim();
                const c2v1 = (c2.value || '').trim();
                const c2v2 = (c2.partner || '').trim();
                const pairCls = isBibleRead ? 'mw-ministry-pair mw-ministry-single' : 'mw-ministry-pair';
                const cellHtml = (v1, v2) => isBibleRead
                  ? `<div class="mw-ministry-cell">${v1 ? escapeHtml(v1) : '<span class="mw-cell-empty">—</span>'}</div>`
                  : `<div class="mw-ministry-cell">${v1 ? escapeHtml(v1) : '<span class="mw-cell-empty">—</span>'}</div>
                     <div class="mw-ministry-cell">${v2 ? escapeHtml(v2) : '<span class="mw-cell-empty">—</span>'}</div>`;
                html.push(`
                  <div class="mw-row mw-grouped-row mw-ministry-card ${grpCls} ${isHiddenPair ? 'prog-pair-hidden' : ''}">
                    <div class="mw-assign-heading"><strong>${escapeHtml(heading)}</strong>${isHiddenPair ? ' <span style="font-size:0.7rem;opacity:0.8;">(დამალულია)</span>' : ''}${quickEditBtn(isMinistry ? 'ministry' : 'treasures', heading, 'dual')}</div>
                    <div class="mw-ministry-grid">
                      <div class="mw-ministry-class-block ${c1Color}">
                        <div class="mw-ministry-class-lbl">პირველი კლასი</div>
                        <div class="${pairCls}">
                          ${cellHtml(c1v1, c1v2)}
                        </div>
                      </div>
                      <div class="mw-ministry-class-block mw-ministry-class-2 ${c2Color}">
                        <div class="mw-ministry-class-lbl">მეორე კლასი</div>
                        <div class="${pairCls}">
                          ${cellHtml(c2v1, c2v2)}
                        </div>
                      </div>
                    </div>
                  </div>`);
              } else {
                html.push(`
                  <div class="mw-row mw-grouped-row ${grpCls}">
                    <div class="mw-assign-heading"><strong>• ${escapeHtml(heading)}</strong></div>
                    <div class="mw-class-line ${c1Color}"><span class="mw-class-lbl">პირველი კლასი:</span> ${escapeHtml((c1.value || '').trim())}</div>
                    <div class="mw-class-line ${c2Color}"><span class="mw-class-lbl">მეორე კლასი:</span> ${escapeHtml((c2.value || '').trim())}</div>
                  </div>`);
              }
              i++;
              continue;
            }

            if (effRoom === 'class1' || effRoom === 'class2') {
              const isHiddenSingle = isMinistry && Boolean(r.hidden);
              if (isHiddenSingle) continue;
              const heading = stripTrailColon(r.label);
              const classLbl = effRoom === 'class1' ? 'პირველი კლასი' : 'მეორე კლასი';
              const lineColor = colorCls || (effRoom === 'class2' ? 'mw-purple' : '');
              const grpCls = r.cardColor ? `mw-grp-${r.cardColor}` : getAssignGroupCls(heading);
              if (isMinistry) {
                const v1 = (r.value || '').trim();
                const v2 = (r.partner || '').trim();
                const hiddenBadge = isHiddenSingle ? ' <span style="font-size:0.7rem;opacity:0.8;">(დამალულია)</span>' : '';
                html.push(`
                  <div class="mw-row mw-grouped-row mw-ministry-card ${grpCls} ${isHiddenSingle ? 'prog-pair-hidden' : ''}">
                    ${heading ? `<div class="mw-assign-heading"><strong>${escapeHtml(heading)}</strong>${hiddenBadge}${quickEditBtn(isMinistry ? 'ministry' : 'treasures', heading, 'dual')}</div>` : ''}
                    <div class="mw-ministry-grid">
                      <div class="mw-ministry-class-block ${effRoom === 'class2' ? 'mw-ministry-class-2' : ''} ${lineColor}">
                        <div class="mw-ministry-class-lbl">${classLbl}</div>
                        <div class="mw-ministry-pair">
                          <div class="mw-ministry-cell">${v1 ? escapeHtml(v1) : '<span class="mw-cell-empty">—</span>'}</div>
                          <div class="mw-ministry-cell">${v2 ? escapeHtml(v2) : '<span class="mw-cell-empty">—</span>'}</div>
                        </div>
                      </div>
                    </div>
                  </div>`);
              } else {
                html.push(`
                  <div class="mw-row mw-grouped-row ${grpCls}">
                    ${heading ? `<div class="mw-assign-heading"><strong>• ${escapeHtml(heading)}</strong></div>` : ''}
                    <div class="mw-class-line ${lineColor}"><span class="mw-class-lbl">${classLbl}:</span> ${escapeHtml((r.value || '').trim())}</div>
                  </div>`);
              }
              continue;
            }

            if (isMinistry && r.hidden) continue;
            const lbl = r.label ? `<strong>• ${escapeHtml(r.label)}</strong> ` : '• ';
            let valHtml = escapeHtml(r.value || '');
            if (String(r.label || '').includes('სიმღერა')) {
              const m = String(r.value || '').match(/\d+/);
              const track = m ? parseInt(m[0], 10) : 0;
              const songUrl = getSongVideoUrl(r.value);
              if (songUrl) {
                const raw = String(r.value || '').trim();
                const title = (window.SONG_TITLES_KA && window.SONG_TITLES_KA[track]) || '';
                const isJustNumber = /^(?:სიმღერა\s*)?\d+\.?$/i.test(raw);
                const labelText = (title && isJustNumber) ? `${raw} — ${title}` : raw;
                valHtml = `<a class="wt-song-link" href="${escapeHtml(songUrl)}" target="_blank" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში">🎵 ${escapeHtml(labelText)}</a>`;
              }
            }
            html.push(`<div class="mw-row ${colorCls}">${lbl}${valHtml}</div>`);
          }
          return html.join('');
        };
        const canQuickEditProg = Boolean(window.CloudSync && (
          window.CloudSync.isSuperAdmin() ||
          (window.CloudSync.isAdmin() && window.CloudSync.hasPerm && (window.CloudSync.hasPerm('lifeMinistry') || window.CloudSync.hasPerm('congregation')))
        ));
        const quickEditBtn = (secKey, lblText, mode = 'single') => canQuickEditProg
          ? `<button type="button" class="mw-quick-edit-btn" data-qe-sec="${secKey}" data-qe-lbl="${escapeHtml(lblText)}" data-qe-mode="${mode}" title="სწრაფი ჩასწორება">✏️</button>`
          : '';
        const formatMidweekSongVal = (lbl, val) => {
          if (String(lbl || '').includes('სიმღერა')) {
            const m = String(val || '').match(/\d+/);
            const track = m ? parseInt(m[0], 10) : 0;
            const songUrl = getSongVideoUrl(val);
            if (songUrl) {
              const raw = String(val || '').trim();
              const title = (window.SONG_TITLES_KA && window.SONG_TITLES_KA[track]) || '';
              const isJustNumber = /^(?:სიმღერა\s*)?\d+\.?$/i.test(raw);
              const labelText = (title && isJustNumber) ? `${raw} — ${title}` : raw;
              return `<a class="wt-song-link" href="${escapeHtml(songUrl)}" target="_blank" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში">🎵 ${escapeHtml(labelText)}</a>`;
            }
          }
          return escapeHtml(val || '');
        };
        const treasuresList = Array.isArray(sec.treasures) ? sec.treasures : [];
        const isTopSummaryRow = (r) => /მოხსენება|სიღრმეები/i.test(normMwLbl(r && r.label));
        const topTalks = treasuresList.filter(isTopSummaryRow);
        const treasuresRest = treasuresList.filter(r => !isTopSummaryRow(r));
        const topCombined = [...(Array.isArray(sec.top) ? sec.top : []), ...topTalks];
        const renderTop2x2 = (rows) => rows.map(r => {
          const effColor = r.color || (r.purple ? 'purple' : '');
          const colorCls = ROW_COLOR_CLASS[effColor] || '';
          let rawLbl = String(r.label || '').trim();
          if (/მოხსენება/i.test(rawLbl) && !/საუნჯე/i.test(rawLbl)) {
            rawLbl = `ღვთის სიტყვის საუნჯე — ${rawLbl}`;
          }
          const lbl = rawLbl ? `<strong>• ${escapeHtml(rawLbl)}</strong> ` : '• ';
          return `<div class="mw-row mw-top-cell ${colorCls}">${lbl}${formatMidweekSongVal(r.label, r.value)}${quickEditBtn('top_or_tr', r.label || '', 'single')}</div>`;
        }).join('');
        const openingSongRaw = String(p.openingSong || '').trim();
        let headerSongHtml = '';
        const openingSongEditBtn = canQuickEditProg
          ? `<button type="button" class="mw-quick-edit-btn mw-song-edit-btn" data-qe-song="openingSong" data-qe-song-title="დასაწყისის სიმღერა" title="სიმღერის ნომრის შეცვლა">✏️</button>`
          : '';
        if (openingSongRaw) {
          const sm = openingSongRaw.match(/\d+/);
          const sTrack = sm ? parseInt(sm[0], 10) : 0;
          const sUrl = getSongVideoUrl(openingSongRaw);
          const sTitle = (window.SONG_TITLES_KA && window.SONG_TITLES_KA[sTrack]) || '';
          const sLabel = sTitle ? `სიმღერა 🎵 ${sTrack} — ${sTitle}` : `სიმღერა 🎵 ${openingSongRaw}`;
          const pillHtml = sUrl
            ? `<a class="mw-header-song-link" href="${escapeHtml(sUrl)}" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში">${escapeHtml(sLabel)}</a>`
            : `<span class="mw-header-song-link">${escapeHtml(sLabel)}</span>`;
          headerSongHtml = `<span style="display:inline-flex;align-items:center;gap:4px;">${pillHtml}${openingSongEditBtn}</span>`;
        } else if (canQuickEditProg) {
          headerSongHtml = `<span style="display:inline-flex;align-items:center;gap:4px;"><span class="mw-header-song-link">🎵 სიმღერა</span>${openingSongEditBtn}</span>`;
        }
        const minList = Array.isArray(sec.ministry) ? sec.ministry : [];
        const leftMinistry = [];
        const rightMinistry = [];
        for (let i = 0; i < minList.length; i++) {
          const cur = minList[i];
          const nxt = minList[i + 1];
          const curLbl = normMwLbl(cur && cur.label);
          const samePair = nxt && curLbl && curLbl === normMwLbl(nxt.label);
          const goLeft = /საუბრის წამოწყება|ინტერესის გაღვივება|ინტერესის გამოვლენა/i.test(curLbl);
          const target = goLeft ? leftMinistry : rightMinistry;
          target.push(cur);
          if (samePair) {
            target.push(nxt);
            i++;
          }
        }
        const leftMinHtml = renderMwSection(leftMinistry, true);
        const rightMinHtml = renderMwSection(rightMinistry, true);
        const isBibleReadRow = (r) => /ბიბლიის კითხვა/i.test(normMwLbl(r && r.label));
        const bibleReadRows = treasuresRest.filter(isBibleReadRow);
        const treasuresOther = treasuresRest.filter(r => !isBibleReadRow(r));
        let bibleReadFullHtml = '';
        const wkLink = (p.link && /^https?:\/\//i.test(p.link.trim())) ? p.link.trim() : '';
        const wrapWkLink = (textHtml, specificUrl = '') => {
          const u = (specificUrl && /^https?:\/\//i.test(specificUrl.trim())) ? specificUrl.trim() : wkLink;
          return u ? `<a class="mw-wk-link" href="${escapeHtml(u)}" rel="noopener" title="გახსნა JW Library-ში">${textHtml}</a>` : textHtml;
        };
        if (bibleReadRows.length > 0) {
          const brC1 = bibleReadRows.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class1') || bibleReadRows[0];
          const brC2 = bibleReadRows.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class2') || bibleReadRows[1] || null;
          const v1 = brC1 ? (brC1.value || '').trim() : '';
          const v2 = brC2 ? (brC2.value || '').trim() : '';
          bibleReadFullHtml = `
            <div class="mw-row mw-grouped-row mw-ministry-card mw-grp-blue mw-bible-full">
              <div class="mw-assign-heading"><strong>${wrapWkLink('ბიბლიის კითხვა')}</strong>${quickEditBtn('treasures', 'ბიბლიის კითხვა', 'bible')}</div>
              <div class="mw-bible-cols">
                <div class="mw-ministry-class-block">
                  <div class="mw-ministry-class-lbl">პირველი კლასი</div>
                  <div class="mw-ministry-pair mw-ministry-single">
                    <div class="mw-ministry-cell">${v1 ? escapeHtml(v1) : '<span class="mw-cell-empty">—</span>'}</div>
                  </div>
                </div>
                <div class="mw-ministry-class-block mw-ministry-class-2 mw-purple">
                  <div class="mw-ministry-class-lbl">მეორე კლასი</div>
                  <div class="mw-ministry-pair mw-ministry-single">
                    <div class="mw-ministry-cell">${v2 ? escapeHtml(v2) : '<span class="mw-cell-empty">—</span>'}</div>
                  </div>
                </div>
              </div>
            </div>`;
        }
        const buildSongSplitRow = (rawVal, fieldKey, titleLabel) => {
          const raw = String(rawVal || '').trim();
          const editBtn = canQuickEditProg
            ? `<button type="button" class="mw-quick-edit-btn mw-song-edit-btn" data-qe-song="${fieldKey}" data-qe-song-title="${titleLabel}" title="სიმღერის ნომრის შეცვლა">✏️</button>`
            : '';
          if (!raw) {
            if (!canQuickEditProg) return '';
            return `<div class="mw-row mw-living-row"><div class="mw-living-lbl"><strong>• სიმღერა:</strong></div><div class="mw-living-val"><span class="muted-small">—</span>${editBtn}</div></div>`;
          }
          const m = raw.match(/\d+/);
          const trk = m ? parseInt(m[0], 10) : 0;
          const url = getSongVideoUrl(raw);
          const t = (window.SONG_TITLES_KA && window.SONG_TITLES_KA[trk]) || '';
          const num = trk || raw;
          const leftLbl = `• სიმღერა ${num}:`;
          const rightLbl = t ? `🎵 ${t}` : `🎵 სიმღერა ${num}`;
          const leftHtml = url
            ? `<a class="wt-song-link" href="${escapeHtml(url)}" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში"><strong>${escapeHtml(leftLbl)}</strong></a>`
            : `<strong>${escapeHtml(leftLbl)}</strong>`;
          const rightHtml = url
            ? `<a class="wt-song-link" href="${escapeHtml(url)}" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში">${escapeHtml(rightLbl)}</a>`
            : escapeHtml(rightLbl);
          return `<div class="mw-row mw-living-row"><div class="mw-living-lbl">${leftHtml}</div><div class="mw-living-val">${rightHtml}${editBtn}</div></div>`;
        };
        const middleSongRowHtml = buildSongSplitRow(p.middleSong, 'middleSong', 'შუა სიმღერა');
        const closingSongRowHtml = buildSongSplitRow(p.closingSong, 'closingSong', 'დაბოლოების სიმღერა');
        const renderLivingFull = (rows) => {
          const list = Array.isArray(rows) ? rows : [];
          let insertedClosing = false;
          const out = list.map(r => {
            const effColor = r.color || (r.purple ? 'purple' : '');
            const colorCls = ROW_COLOR_CLASS[effColor] || '';
            const rawLbl = String(r.label || '').trim();
            const partner = String(r.partner || '').trim();
            const isStudyRow = /ბიბლიის შესწავლა/i.test(rawLbl);
            const isTopicRow = /თემა|შესწავლა/i.test(rawLbl);
            const isPrayerRow = /ლოცვა/i.test(rawLbl);
            const prefix = (isPrayerRow && !insertedClosing && closingSongRowHtml) ? (insertedClosing = true, closingSongRowHtml) : '';
            const formatLivingTopicVal = (rObj) => {
              const txt = formatMidweekSongVal(rawLbl, rObj.value);
              const u = String(rObj.link || '').trim();
              if (u && /^https?:\/\//i.test(u) && (rObj.value || '').trim()) {
                return `<a class="wt-song-link" href="${escapeHtml(u)}" target="_blank" rel="noopener" title="გახსნა JW Library-ში">${txt}</a>`;
              }
              return txt;
            };
            if (isStudyRow) {
              return `${prefix}
                <div class="mw-sec-blue-bar">${wrapWkLink('კრების ბიბლიის შესწავლა', r.link)}${quickEditBtn('living', rawLbl, 'livingTopic')}</div>
                ${(r.value || '').trim() ? `<div class="mw-row mw-living-row ${colorCls}"><div class="mw-living-lbl"><strong>• თემა:</strong></div><div class="mw-living-val">${formatLivingTopicVal(r)}</div></div>` : ''}
                <div class="mw-row mw-living-row ${colorCls}"><div class="mw-living-lbl"><strong>• ჩამტარებელი:</strong></div><div class="mw-living-val">${escapeHtml(partner || '')}</div></div>`;
            }
            if (isTopicRow && partner) {
              return `${prefix}<div class="mw-row mw-living-row ${colorCls}"><div class="mw-living-lbl"><strong>• ${escapeHtml(rawLbl)}</strong> ${formatLivingTopicVal(r)}</div><div class="mw-living-val"><strong>ჩამტარებელი:</strong> ${escapeHtml(partner)}${quickEditBtn('living', rawLbl, 'livingTopic')}</div></div>`;
            }
            const lbl = rawLbl ? `<strong>• ${escapeHtml(rawLbl)}</strong>` : '•';
            return `${prefix}<div class="mw-row mw-living-row ${colorCls}"><div class="mw-living-lbl">${lbl}</div><div class="mw-living-val">${formatLivingTopicVal(r)}${quickEditBtn('living', rawLbl, isTopicRow ? 'livingTopic' : 'single')}</div></div>`;
          }).join('');
          return (!insertedClosing && closingSongRowHtml) ? (out + closingSongRowHtml) : out;
        };
        const wkHeaderLink = (p.link && /^https?:\/\//i.test(p.link.trim())) ? p.link.trim() : '';
        const headerTreasuresEditBtn = canQuickEditProg
          ? `<button type="button" class="mw-quick-edit-btn mw-wk-link-edit-btn" data-qe-wklink="1" title="კვირის JW ბმულის შეცვლა">✏️</button>`
          : '';
        const headerTreasuresHtml = wkHeaderLink
          ? `<span style="display:inline-flex;align-items:center;gap:4px;"><a class="mw-header-song-link" href="${escapeHtml(wkHeaderLink)}" rel="noopener" title="ღვთის სიტყვის საუნჯე — JW Library">💎 ღვთის სიტყვის საუნჯე</a>${headerTreasuresEditBtn}</span>`
          : (canQuickEditProg ? `<span style="display:inline-flex;align-items:center;gap:4px;"><span class="mw-header-song-link">💎 ღვთის სიტყვის საუნჯე</span>${headerTreasuresEditBtn}</span>` : '');
        const weekDateText = (p.weekTitle || 'ცხოვრება და მსახურება').trim();
        const weekDateEditBtn = canQuickEditProg
          ? `<button type="button" class="mw-quick-edit-btn mw-date-edit-btn" data-qe-date="1" title="თარიღის შეცვლა">✏️</button>`
          : '';
        const centerDateHtml = `<span class="mw-header-date-pill" style="display:inline-flex;align-items:center;gap:4px;"><span>${escapeHtml(weekDateText)}</span>${weekDateEditBtn}</span>`;
        const minDisplayBlocks = [];
        for (let i = 0; i < minList.length; i++) {
          const cur = minList[i];
          const nxt = minList[i + 1];
          const curLbl = normMwLbl(cur && cur.label);
          const samePair = nxt && curLbl && curLbl === normMwLbl(nxt.label);
          const pairRows = samePair ? [cur, nxt] : [cur];
          if (samePair) i++;
          const isHiddenBlk = pairRows.every(x => x && x.hidden);
          if (isHiddenBlk) continue;
          minDisplayBlocks.push(pairRows);
        }
        const numberedMinHtml = minDisplayBlocks
          .map((pairRows, idx) => ({
            pairRows,
            ord: (pairRows[0] && Number(pairRows[0].order) > 0) ? Number(pairRows[0].order) : (100 + idx)
          }))
          .sort((a, b) => a.ord - b.ord)
          .map((item, bNum) => {
            const blockHtml = renderMwSection(item.pairRows, true);
            const curOrd = (item.pairRows[0] && Number(item.pairRows[0].order) > 0) ? Number(item.pairRows[0].order) : 0;
            const displayNum = curOrd || (bNum + 1);
            const rawLblForOrd = stripTrailColon((item.pairRows[0] && item.pairRows[0].label) || '');
            const ordSelectHtml = canQuickEditProg
              ? ` <select class="mw-inline-ord-sel" data-ord-lbl="${escapeHtml(rawLblForOrd)}" title="რიგითობა" style="font-size:0.72rem;font-weight:700;padding:1px 4px;border-radius:6px;border:1px solid rgba(15,23,42,0.25);background:#fff;color:#0f172a;vertical-align:middle;">
                  <option value="0" ${curOrd === 0 ? 'selected' : ''}>ავტო</option>
                  <option value="1" ${curOrd === 1 ? 'selected' : ''}>1</option>
                  <option value="2" ${curOrd === 2 ? 'selected' : ''}>2</option>
                  <option value="3" ${curOrd === 3 ? 'selected' : ''}>3</option>
                  <option value="4" ${curOrd === 4 ? 'selected' : ''}>4</option>
                  <option value="5" ${curOrd === 5 ? 'selected' : ''}>5</option>
                  <option value="6" ${curOrd === 6 ? 'selected' : ''}>6</option>
                </select>`
              : '';
            return blockHtml
              .replace('<div class="mw-assign-heading"><strong>', `<div class="mw-assign-heading"><strong>${displayNum}. `)
              .replace('</strong>', `</strong>${ordSelectHtml}`);
          }).join('');
        blocks.push(`
          <div class="mw-table">
            <div class="mw-header-blue mw-header-with-song">
              ${headerSongHtml || '<span></span>'}
              ${centerDateHtml}
              ${headerTreasuresHtml || '<span></span>'}
            </div>
            <div class="mw-top-2x2">${renderTop2x2(topCombined)}</div>
            ${bibleReadFullHtml}
            ${numberedMinHtml ? `<div class="mw-sec-orange">ქრისტიანული მსახურება</div><div class="mw-grid mw-grid-equal mw-ministry-2col">${numberedMinHtml}</div>` : ''}
            ${treasuresOther.length ? `<div class="mw-row">${renderMwSection(treasuresOther)}</div>` : ''}
            <div class="mw-living-full">
              <div class="mw-sec-red">ქრისტიანული ცხოვრება</div>
              ${middleSongRowHtml}
              ${renderLivingFull(sec.living)}
            </div>
          </div>`);
      }
    } else {
      const sec = getProgramSections(p);
      const wRows = sec.weekend || [];
      if (wRows.length > 0 || p.weekendDate) {
        const renderedRows = [];
        const fmtSongValue = (lbl, val) => {
          if (lbl.includes('სიმღერა')) {
            const m = String(val || '').match(/\d+/);
            const track = m ? parseInt(m[0], 10) : 0;
            const songUrl = getSongVideoUrl(val);
            if (songUrl) {
              const raw = String(val || '').trim();
              const title = (window.SONG_TITLES_KA && window.SONG_TITLES_KA[track]) || '';
              const isJustNumber = /^(?:სიმღერა\s*)?\d+\.?$/i.test(raw);
              const labelText = (title && isJustNumber) ? `${raw} — ${title}` : raw;
              return `<a class="wt-song-link" href="${escapeHtml(songUrl)}" target="_blank" rel="noopener" title="სიმღერის ვიდეოს გახსნა JW Library-ში">🎵 ${escapeHtml(labelText)}</a>`;
            }
          }
          return escapeHtml(val || '');
        };
        let seenWatchtower = false;
        const isTalkRow = (lbl) => lbl.includes('თავმჯდომარე') || lbl.includes('საჯარო') || lbl.includes('მომხსენებელი') || (!seenWatchtower && lbl.includes('სიმღერა'));
        for (let i = 0; i < wRows.length; i++) {
          const cur = wRows[i];
          const curLbl = cur.label || '';
          if (isTalkRow(curLbl)) {
            const grp = [];
            while (i < wRows.length && isTalkRow(wRows[i].label || '')) {
              const r = wRows[i];
              const rl = r.label || '';
              const l = rl ? `<strong>${escapeHtml(rl)}</strong> ` : '';
              grp.push(`<div class="wt-talk-line">${l}${fmtSongValue(rl, r.value)}</div>`);
              i++;
            }
            i--;
            renderedRows.push(`<div class="wt-sec-center wt-sec-public">საჯარო</div>`);
            renderedRows.push(`<div class="wt-talk-group">${grp.join('')}</div>`);
          } else if (curLbl.includes('საგუშაგო')) {
            seenWatchtower = true;
            const wtUrl = getWatchtowerWeekUrl(p);
            const valPart = cur.value ? `: ${escapeHtml(cur.value)}` : '';
            renderedRows.push(`<div class="wt-row wt-sec-center wt-sec-watchtower"><a class="wt-sec-link" href="${escapeHtml(wtUrl)}" target="_blank" rel="noopener" title="გახსნა JW Library-ში">📘 საგუშაგო კოშკის შესწავლა</a>${valPart}</div>`);
          } else {
            const lbl = curLbl ? `<strong>${escapeHtml(curLbl)}</strong> ` : '';
            renderedRows.push(`<div class="wt-row"><span>${lbl}${fmtSongValue(curLbl, cur.value)}</span></div>`);
          }
        }
        blocks.push(`
          <div class="wt-table-title">საჯარო მოხსენება და საგუშაგო კოშკის განხილვა</div>
          <div class="mw-table wt-table">
            <div class="wt-date-header">${escapeHtml(p.weekendDate || p.weekTitle || 'კვირის შეხვედრა')}</div>
            ${renderedRows.join('')}
          </div>`);
      }
    }

    if (p.myAssignment) {
      blocks.push(`<div class="prog-block assignment"><div class="prog-block-title">⭐ ჩემი დავალება</div><div class="prog-block-text">${escapeHtml(p.myAssignment)}</div></div>`);
    }

    const defaultProgLink = 'https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&docid=202026407';
    els.programLinkBtn.href = p.link || defaultProgLink;

    if (blocks.length === 0) {
      els.programView.innerHTML = `<p class="muted-small">შეგიძლიათ გახსნათ პროგრამა ქვედა ღილაკით (JW.org / JW Library).</p>`;
    } else {
      els.programView.innerHTML = blocks.join('');
    }
  }

  if (els.progTabDaily) {
    els.progTabDaily.addEventListener('click', () => {
      activeProgTab = 'daily';
      renderProgram();
    });
  }

  function canEditSharedCong() {
    if (!window.CloudSync) return false;
    return Boolean(
      window.CloudSync.hasAdminPerm('congregation') ||
      window.CloudSync.hasAdminPerm('lifeMinistry') ||
      window.CloudSync.hasAdminPerm('publicTalks') ||
      window.CloudSync.hasAdminPerm('announcements')
    );
  }

  function canQuickEditTab(kind) {
    if (!window.CloudSync) return false;
    if (window.CloudSync.hasAdminPerm('congregation')) return true;
    if (kind === 'announcements') return window.CloudSync.hasAdminPerm('announcements');
    if (kind === 'midweek') return window.CloudSync.hasAdminPerm('lifeMinistry');
    if (kind === 'weekend') return window.CloudSync.hasAdminPerm('publicTalks');
    return false;
  }

  function updateQuickEditButtonsVisibility() {
    document.querySelectorAll('.prog-tab-edit-btn').forEach(btn => {
      btn.classList.toggle('hidden', !canQuickEditTab(btn.dataset.quickEdit));
    });
    const canManageTerr = Boolean(window.CloudSync && window.CloudSync.hasAdminPerm('territories'));
    if (els.quickAddTerritoryBtn) {
      els.quickAddTerritoryBtn.classList.toggle('hidden', !canManageTerr);
    }
    if (els.addMapBtn) {
      els.addMapBtn.classList.toggle('hidden', !canManageTerr);
    }
    if (els.terrAdminQuickPanel) {
      els.terrAdminQuickPanel.classList.toggle('hidden', !canManageTerr);
      if (canManageTerr && typeof loadAdminTerritories === 'function') {
        loadAdminTerritories().catch(() => {});
      }
    }
  }

  if (els.quickAddTerritoryBtn) {
    els.quickAddTerritoryBtn.addEventListener('click', () => {
      if (!window.CloudSync || !window.CloudSync.hasAdminPerm('territories')) {
        showToast('უბნის დამატების უფლება არ გაქვთ');
        return;
      }
      if (els.adminModal) els.adminModal.classList.remove('hidden');
      const terrTabBtn = document.querySelector('[data-admin-tab="admin-tab-territories"]');
      if (terrTabBtn) terrTabBtn.click();
      if (typeof resetAdminTerritoryForm === 'function') resetAdminTerritoryForm();
      const sheet = els.adminModal ? els.adminModal.querySelector('.modal-sheet') : null;
      if (sheet) sheet.scrollTop = 0;
      setTimeout(() => {
        if (els.adminTerrNumberInput) els.adminTerrNumberInput.focus();
      }, 80);
    });
  }

  document.querySelectorAll('.prog-tab-edit-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const kind = btn.dataset.quickEdit;
      if (!canQuickEditTab(kind)) {
        showToast('ჩასწორების უფლება არ გაქვთ');
        return;
      }
      if (kind === 'announcements') {
        activeProgTab = 'announcements';
        renderProgram();
        openAdminAnnouncementEditor();
      } else if (kind === 'midweek') {
        activeProgTab = 'midweek';
        renderProgram();
        openProgramModal();
      } else if (kind === 'weekend') {
        activeProgTab = 'weekend';
        renderProgram();
        openProgramModal();
      } else if (kind === 'daily') {
        activeProgTab = 'daily';
        renderProgram();
        const curNote = (state.dailyNote || '').trim();
        const entered = prompt('ჩაწერეთ მოკლე შენიშვნა / მინიშნება წმინდა წერილების განხილვისთვის (ცარიელი — წაშლა):', curNote);
        if (entered === null) return;
        const clean = entered.trim().slice(0, 500);
        state.dailyNote = clean;
        saveState();
        renderProgram();
        lastLocalSharedSaveMs = Date.now();
        try {
          await window.CloudSync.saveSharedCongregation({ dailyNote: clean });
          showToast(clean ? 'შენიშვნა შენახულია ✓' : 'შენიშვნა წაიშალა');
        } catch {
          showToast('შენახვა ვერ მოხერხდა');
        }
      }
    });
  });

  if (els.progTabAnnouncements) {
    els.progTabAnnouncements.addEventListener('click', () => {
      activeProgTab = 'announcements';
      renderProgram();
    });
  }

  els.progTabMidweek.addEventListener('click', () => {
    activeProgTab = 'midweek';
    renderProgram();
  });

  els.progTabWeekend.addEventListener('click', () => {
    activeProgTab = 'weekend';
    renderProgram();
  });

  function renderBibleReading() {
    if (!els.personalBibleView) return;
    const blocks = [];

    const bp = state.biblePlan || { years: 1, currentDay: 1, startDate: '', startOffset: 0, doneDays: {}, planPicked: false };
    const years = [1, 2, 3, 4, 5].includes(bp.years) ? bp.years : 1;
    const startOffset = Number.isInteger(bp.startOffset) ? bp.startOffset : 0;
    const showYearPicker = !bp.planPicked || bpForceShowYears;
    const totalDays = years * 365;
    if (!bp.startDate) {
      bp.startDate = getTodayIsoLocal();
    }
    const todayDay = getBibleDayForToday(bp.startDate, totalDays);
    const curDay = Math.max(1, Math.min(totalDays, bp.currentDay || todayDay));
    const doneMap = (bp.doneDays && bp.doneDays[years]) || {};
    const doneCount = Object.keys(doneMap).filter(k => doneMap[k]).length;

    let behindCount = 0;
    let firstBehindDay = null;
    for (let d = 1; d < todayDay; d++) {
      if (!doneMap[d]) {
        behindCount++;
        if (firstBehindDay === null) firstBehindDay = d;
      }
    }

    const startChIdx = (Math.floor(((curDay - 1) * 1189) / totalDays) + startOffset) % 1189;
    const curBookInfo = bookIndexAtChapter(startChIdx);
    const showBooks = Boolean(bpShowAllBooks);
    const selBookIdx = bpSelectedBookIdx !== null ? bpSelectedBookIdx : curBookInfo.bookIdx;
    const selBookCount = BIBLE_BOOKS_KA[selBookIdx][1];
    const selChapNum = bpSelectedChapNum !== null ? Math.min(selBookCount, Math.max(1, bpSelectedChapNum)) : (selBookIdx === curBookInfo.bookIdx ? curBookInfo.ch : 1);

    const winStart = Math.max(1, curDay - 15);
    const winEnd = Math.min(totalDays, curDay + 45);
    const WEEKDAYS_SHORT_KA = ['კვ.', 'ორშ.', 'სამ.', 'ოთხ.', 'ხუთ.', 'პარ.', 'შაბ.'];

    const rowsHtml = [];
    let prevMonth = -1;
    for (let d = winStart; d <= winEnd; d++) {
      const dt = getBibleDayDateObj(bp.startDate, d);
      const wdIdx = dt.getDay();
      const wdName = WEEKDAYS_SHORT_KA[wdIdx];
      const dayNumStr = String(dt.getDate()).padStart(2, '0');
      const mIdx = dt.getMonth();
      if (mIdx !== prevMonth) {
        rowsHtml.push(`<div class="bp-month-sep">${escapeHtml(MONTHS_KA[mIdx] || '')} ${dt.getFullYear()}</div>`);
        prevMonth = mIdx;
      }
      const isWeekStart = wdIdx === 1 && d > winStart;
      const isDone = Boolean(doneMap[d]);
      const isToday = d === todayDay;
      const isBehind = !isDone && d < todayDay;
      const rowCls = isDone ? 'done' : (isToday ? 'today' : (isBehind ? 'behind' : 'future'));
      const rText = getBibleReadingForDay(years, d, startOffset);
      const dStartCh = (Math.floor(((d - 1) * 1189) / totalDays) + startOffset) % 1189;
      const dBook = bookIndexAtChapter(dStartCh);
      const jwUrl = `https://www.jw.org/finder?wtlocale=GE&prefer=lang&bible=${String(dBook.bookIdx + 1).padStart(2, '0')}${String(dBook.ch).padStart(3, '0')}000&srcid=share`;

      rowsHtml.push(`
        <div class="bp-list-row ${rowCls} ${isWeekStart ? 'week-gap' : ''}" data-bp-row="${d}">
          <span class="bp-row-wd">${wdName}</span>
          <span class="bp-row-num">${dayNumStr}</span>
          <a class="bp-row-text" href="${jwUrl}" target="_blank" rel="noopener" title="გახსნა JW Library-ში">${escapeHtml(rText)}</a>
          <button type="button" class="bp-row-check" data-bp-toggle="${d}" aria-label="მონიშვნა">${isDone ? '☑' : '☐'}</button>
        </div>`);
    }

    const pct = Math.min(100, Math.round((doneCount / totalDays) * 100));
    const subtitleText = behindCount > 0
      ? `ჩამორჩენა გაქვთ <strong>${behindCount} დღე</strong> • წაკითხულია ${doneCount}/${totalDays} (${pct}%)`
      : (doneCount > 0 ? `გეგმას მიჰყვებით ✅ • წაკითხულია ${doneCount}/${totalDays} (${pct}%)` : `დღე ${todayDay} / ${totalDays}`);

    blocks.push(`
      <div class="bp-shell">
        <div class="bp-banner">
          <div class="bp-banner-title">თანმიმდევრული (${years} წელი)</div>
          <div class="bp-banner-sub">${subtitleText}</div>
        </div>

        ${showYearPicker ? `
          <div class="bp-years-row" style="padding:8px 10px 6px;">
            ${[1, 2, 3, 4, 5].map(y => `<button type="button" class="bp-year-btn ${y === years ? 'active' : ''}" data-bp-years="${y}">${y}-წლიანი</button>`).join('')}
          </div>` : ''}

        <div class="bp-list-wrap">
          ${winStart > 1 ? `<button type="button" class="btn btn-sm btn-secondary bp-more-btn" data-bp-shift="-30">▲ წინა დღეები</button>` : ''}
          ${rowsHtml.join('')}
          ${winEnd < totalDays ? `<button type="button" class="btn btn-sm btn-secondary bp-more-btn" data-bp-shift="30">▼ შემდეგი დღეები</button>` : ''}
        </div>

        <div class="bp-footer-bar">
          <button type="button" class="bp-foot-btn" data-bp-first-behind title="პირველ ჩამორჩენილზე გადასვლა" ${firstBehindDay === null ? 'disabled' : ''}><span>➡️🟥</span><small>ჩამორჩ.</small></button>
          <button type="button" class="bp-foot-btn" data-bp-today title="დღევანდელზე გადასვლა"><span>➡️🟩</span><small>დღეს</small></button>
          <button type="button" class="bp-foot-btn" data-bp-toggle-books title="წიგნის / თავის არჩევა"><span>📚</span><small>წიგნები</small></button>
          <div style="position:relative; display:inline-flex;">
            <button type="button" class="bp-foot-btn" title="დაწყების თარიღის შეცვლა"><span>🗓️</span><small>თარიღი</small></button>
            <input type="date" data-bp-start-date value="${escapeHtml(bp.startDate)}" aria-label="დაწყების თარიღი" style="position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; z-index:2;">
          </div>
          <button type="button" class="bp-foot-btn" data-bp-change-plan title="გეგმის შეცვლა (1–5 წელი)"><span>⚙️</span><small>წლები</small></button>
        </div>

        ${showBooks ? `
          <div class="bp-books-browser" style="padding:10px;">
            <div class="bp-jump-row" style="margin-bottom:6px;">
              <select class="bp-select" data-bp-book-select aria-label="ბიბლიის წიგნი">
                ${BIBLE_BOOKS_KA.map((b, bi) => `<option value="${bi}" ${bi === selBookIdx ? 'selected' : ''}>${bi + 1}. ${escapeHtml(b[0])}</option>`).join('')}
              </select>
              <select class="bp-select bp-select-chap" data-bp-chap-select aria-label="თავი">
                ${Array.from({ length: selBookCount }, (_, ci) => `<option value="${ci + 1}" ${ci + 1 === selChapNum ? 'selected' : ''}>თავი ${ci + 1}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-sm btn-primary" data-bp-start-from-pick>▶️ დაწყება</button>
            </div>
            <div class="bp-books-grid">
              ${BIBLE_BOOKS_KA.map((b, bi) => `<button type="button" class="bp-book-chip ${bi === selBookIdx ? 'active' : ''}" data-bp-pick-book="${bi}">${escapeHtml(b[0])}</button>`).join('')}
            </div>
            <div class="bp-chaps-title">${escapeHtml(BIBLE_BOOKS_KA[selBookIdx][0])} — აირჩიეთ თავი და დააჭირეთ „დაწყება“-ს:</div>
            <div class="bp-chaps-grid">
              ${Array.from({ length: selBookCount }, (_, ci) => {
                const chNum = ci + 1;
                const chDay = chapterToDay(years, selBookIdx, chNum, startOffset);
                const chDone = Boolean(doneMap[chDay]);
                const isPicked = chNum === selChapNum;
                return `<button type="button" class="bp-chap-chip ${chDone ? 'done' : ''} ${isPicked ? 'current' : ''}" data-bp-pick-chap="${selBookIdx}:${chNum}">${chNum}</button>`;
              }).join('')}
            </div>
          </div>` : ''}
      </div>`);

    blocks.push(`<a class="btn btn-sm btn-secondary" style="margin-top:4px; align-self:flex-start;" href="https://www.jw.org/ka/%E1%83%91%E1%83%98%E1%83%91%E1%83%9A%E1%83%98%E1%83%90%E1%83%A1-%E1%83%93%E1%83%90-%E1%83%97%E1%83%A5%E1%83%95%E1%83%94%E1%83%9C/%E1%83%91%E1%83%98%E1%83%91%E1%83%9A%E1%83%98%E1%83%90/%E1%83%AC%E1%83%90%E1%83%98%E1%83%99%E1%83%98%E1%83%97%E1%83%AE%E1%83%94%E1%83%97/" target="_blank" rel="noopener">🌐 ბიბლიის გახსნა (JW.org)</a>`);

    els.personalBibleView.innerHTML = blocks.join('');
  }

  const BIBLE_BOOKS_KA = [
    ['დაბადება', 50], ['გამოსვლა', 40], ['ლევიანები', 27], ['რიცხვები', 36], ['კანონი', 34],
    ['იესო ნავეს ძე', 24], ['მსაჯულები', 21], ['რუთი', 4], ['1 სამუელი', 31], ['2 სამუელი', 24],
    ['1 მეფეები', 22], ['2 მეფეები', 25], ['1 მატიანე', 29], ['2 მატიანე', 36], ['ეზრა', 10],
    ['ნეემია', 13], ['ესთერი', 10], ['იობი', 42], ['ფსალმუნები', 150], ['იგავები', 31],
    ['ეკლესიასტე', 12], ['ქებათა ქება', 8], ['ესაია', 66], ['იერემია', 52], ['გოდება', 5],
    ['ეზეკიელი', 48], ['დანიელი', 12], ['ოსია', 14], ['იოელი', 3], ['ამოსი', 9],
    ['აბდია', 1], ['იონა', 4], ['მიქა', 7], ['ნაუმი', 3], ['აბაკუმი', 3],
    ['სოფონია', 3], ['ანგია', 2], ['ზაქარია', 14], ['მალაქია', 4],
    ['მათე', 28], ['მარკოზი', 16], ['ლუკა', 24], ['იოანე', 21], ['საქმეები', 28],
    ['რომაელები', 16], ['1 კორინთელები', 16], ['2 კორინთელები', 13], ['გალატელები', 6], ['ეფესოელები', 6],
    ['ფილიპელები', 4], ['კოლოსელები', 4], ['1 თესალონიკელები', 5], ['2 თესალონიკელები', 3], ['1 ტიმოთე', 6],
    ['2 ტიმოთე', 4], ['ტიტე', 3], ['ფილიმონი', 1], ['ებრაელები', 13], ['იაკობი', 5],
    ['1 პეტრე', 5], ['2 პეტრე', 3], ['1 იოანე', 5], ['2 იოანე', 1], ['3 იოანე', 1],
    ['იუდა', 1], ['გამოცხადება', 22]
  ];

  let bpShowAllBooks = false;
  let bpSelectedBookIdx = null;
  let bpSelectedChapNum = null;
  let bpForceShowYears = false;

  function getTodayIsoLocal() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseIsoLocal(iso) {
    const parts = (iso || '').split('-');
    if (parts.length !== 3) return new Date();
    return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
  }

  function getBibleDayDateObj(startIso, dayNum) {
    const base = parseIsoLocal(startIso || getTodayIsoLocal());
    base.setDate(base.getDate() + (dayNum - 1));
    return base;
  }

  function formatBibleDayDate(startIso, dayNum) {
    const base = getBibleDayDateObj(startIso, dayNum);
    const mName = MONTHS_KA[base.getMonth()] || '';
    return `${base.getDate()} ${mName}`;
  }

  function getBibleDayForToday(startIso, totalDays) {
    const base = parseIsoLocal(startIso || getTodayIsoLocal());
    const now = parseIsoLocal(getTodayIsoLocal());
    const diff = Math.floor((now - base) / 86400000) + 1;
    return Math.max(1, Math.min(totalDays, diff));
  }

  function bookIndexAtChapter(idx) {
    let rem = idx;
    for (let bi = 0; bi < BIBLE_BOOKS_KA.length; bi++) {
      const [name, count] = BIBLE_BOOKS_KA[bi];
      if (rem < count) return { bookIdx: bi, name, ch: rem + 1 };
      rem -= count;
    }
    return { bookIdx: 65, name: 'გამოცხადება', ch: 22 };
  }

  function chapterAtIndex(idx) {
    return bookIndexAtChapter(idx);
  }

  function getGlobalChapterIndex(bookIdx, chapNum) {
    let idx = 0;
    for (let i = 0; i < bookIdx; i++) idx += BIBLE_BOOKS_KA[i][1];
    return idx + Math.max(0, chapNum - 1);
  }

  function chapterToDay(years, bookIdx, chapNum, startOffset = 0) {
    const totalDays = years * 365;
    const globalIdx = getGlobalChapterIndex(bookIdx, chapNum);
    const relIdx = (globalIdx - startOffset + 1189) % 1189;
    let day = Math.max(1, Math.min(totalDays, Math.floor((relIdx * totalDays) / 1189) + 1));
    while (day < totalDays && Math.floor((day * 1189) / totalDays) - 1 < relIdx) {
      day++;
    }
    return day;
  }

  function getBibleReadingForDay(years, day, startOffset = 0) {
    const totalDays = years * 365;
    const totalChapters = 1189;
    const startIdx = (Math.floor(((day - 1) * totalChapters) / totalDays) + startOffset) % totalChapters;
    const endIdx = (Math.max(Math.floor(((day - 1) * totalChapters) / totalDays), Math.floor((day * totalChapters) / totalDays) - 1) + startOffset) % totalChapters;
    const s = chapterAtIndex(startIdx);
    const e = chapterAtIndex(endIdx);
    if (s.name === e.name) {
      return s.ch === e.ch ? `${s.name} ${s.ch}` : `${s.name} ${s.ch}–${e.ch}`;
    }
    return `${s.name} ${s.ch} – ${e.name} ${e.ch}`;
  }

  let currentAnnouncementsList = [];
  let currentAnnAudio = '';
  let currentAnnFile = null;
  let annDraftImg = '';
  let annDraftAudio = '';
  let annDraftFile = null;
  let annRecorder = null;
  let annRecStream = null;
  let annRecChunks = [];
  let annRecTimer = null;
  let annRecSeconds = 0;
  let annRecCancelled = false;

  function normalizeAnnouncementsFromShared(shared) {
    if (shared && Array.isArray(shared.announcements)) {
      return shared.announcements.filter(a => a && typeof a === 'object').map(a => ({
        id: String(a.id || ('ann-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6))),
        text: String(a.text || ''),
        image: typeof a.image === 'string' ? a.image : '',
        audio: typeof a.audio === 'string' ? a.audio : '',
        file: (a.file && typeof a.file === 'object' && a.file.data) ? a.file : null,
        createdAt: Number(a.createdAt) || Date.now(),
        expiresAt: typeof a.expiresAt === 'string' ? a.expiresAt : '',
        customHeader: typeof a.customHeader === 'string' ? a.customHeader : '',
        hideHeaderDate: Boolean(a.hideHeaderDate)
      }));
    }
    const legacyText = ((shared && shared.announcement) || '').trim();
    const legacyImg = (shared && shared.announcementImage) || '';
    const legacyAudio = (shared && typeof shared.announcementAudio === 'string') ? shared.announcementAudio : '';
    const legacyFile = (shared && shared.announcementFile && typeof shared.announcementFile === 'object' && shared.announcementFile.data)
      ? shared.announcementFile
      : null;
    if (legacyText || legacyImg || legacyAudio || legacyFile) {
      return [{
        id: 'ann-legacy-1',
        text: legacyText,
        image: legacyImg,
        audio: legacyAudio,
        file: legacyFile,
        createdAt: Date.now(),
        expiresAt: ''
      }];
    }
    return [];
  }

  function buildAnnouncementsCloudPayload(list) {
    const clean = Array.isArray(list) ? list : [];
    const todayIso = getTodayIsoLocal();
    const active = clean.filter(a => !a.expiresAt || a.expiresAt >= todayIso);
    const first = active[0] || null;
    return {
      announcements: clean,
      announcement: first ? (first.text || '') : '',
      announcementImage: first ? (first.image || '') : '',
      announcementAudio: first ? (first.audio || '') : '',
      announcementFile: first && first.file ? first.file : null
    };
  }

  function renderAnnouncementFileCardHtml(fileObj) {
    if (!fileObj || !fileObj.data) return '';
    const name = String(fileObj.name || 'document');
    const info = typeof getFileBadgeInfo === 'function'
      ? getFileBadgeInfo(name)
      : { ext: 'FILE', color: '#475569', label: '📄 დოკუმენტი' };
    return `
      <a class="ann-file-card" href="${escapeHtml(fileObj.data)}" download="${escapeHtml(name)}">
        <span class="ann-file-badge" style="background:${escapeHtml(info.color)};">${escapeHtml(info.ext)}</span>
        <div class="ann-file-meta">
          <div class="ann-file-name">${escapeHtml(name)}</div>
          <div class="ann-file-sub">${escapeHtml(info.label)} • ⬇️ გახსნა / ჩამოწერა</div>
        </div>
      </a>`;
  }

  let currentEventsBannerId = '';

  function applyAnnouncementUI(shared) {
    if (!shared) return;
    currentAnnouncementsList = normalizeAnnouncementsFromShared(shared);
    const todayIso = getTodayIsoLocal();
    const canEditAnn = Boolean(window.CloudSync && (window.CloudSync.hasAdminPerm('congregation') || window.CloudSync.hasAdminPerm('announcements')));
    // Top box ("📅 მომავალი ღონისძიებები") shows ONLY active scheduled events (with expiresAt / hideHeaderDate)
    const eventItems = currentAnnouncementsList.filter(a => (a.expiresAt || a.hideHeaderDate) && (!a.expiresAt || a.expiresAt >= todayIso));
    const regularItems = currentAnnouncementsList.filter(a => !a.expiresAt && !a.hideHeaderDate);
    const topEvent = eventItems[0] || null;
    const firstRegular = regularItems[0] || null;

    currentEventsBannerId = topEvent ? topEvent.id : '';
    state.lastAnnouncementText = firstRegular ? (firstRegular.text || '').trim() : '';
    state.lastAnnouncementImage = firstRegular ? (firstRegular.image || '') : '';
    currentAnnAudio = firstRegular ? (firstRegular.audio || '') : '';
    currentAnnFile = firstRegular && firstRegular.file && firstRegular.file.data ? firstRegular.file : null;

    if (els.editEventsBannerBtn) {
      els.editEventsBannerBtn.classList.toggle('hidden', !canEditAnn);
    }

    if (eventItems.length > 0) {
      const combinedText = eventItems
        .map(ev => (ev.text || '').trim())
        .filter(Boolean)
        .join('\n\n');
      const firstImg = (eventItems.find(ev => ev.image) || {}).image || '';
      const firstAudio = (eventItems.find(ev => ev.audio) || {}).audio || '';
      const firstFile = (eventItems.find(ev => ev.file && ev.file.data) || {}).file || null;

      els.announcementText.textContent = combinedText;
      els.announcementText.classList.toggle('hidden', !combinedText);
      if (firstImg) {
        els.announcementImage.src = firstImg;
        els.announcementImage.classList.remove('hidden');
        if (els.announcementImgDeleteBtn) {
          els.announcementImgDeleteBtn.classList.toggle('hidden', !canEditAnn);
        }
      } else {
        els.announcementImage.src = '';
        els.announcementImage.classList.add('hidden');
        if (els.announcementImgDeleteBtn) els.announcementImgDeleteBtn.classList.add('hidden');
      }
      if (els.announcementAudioPlayer) {
        if (firstAudio) {
          els.announcementAudioPlayer.src = firstAudio;
          els.announcementAudioPlayer.classList.remove('hidden');
        } else {
          els.announcementAudioPlayer.removeAttribute('src');
          els.announcementAudioPlayer.classList.add('hidden');
        }
      }
      if (els.announcementFileWrap) {
        if (firstFile) {
          els.announcementFileWrap.innerHTML = renderAnnouncementFileCardHtml(firstFile);
          els.announcementFileWrap.classList.remove('hidden');
        } else {
          els.announcementFileWrap.innerHTML = '';
          els.announcementFileWrap.classList.add('hidden');
        }
      }
      hasActiveEventsBanner = true;
    } else {
      hasActiveEventsBanner = false;
    }
    updateAnnouncementBannerVisibility();
  }

  if (els.editEventsBannerBtn) {
    els.editEventsBannerBtn.addEventListener('click', () => {
      openAdminAnnouncementEditor(currentEventsBannerId || '');
    });
  }

  function refreshAnnEditorPreviews() {
    if (els.annEditImgPreviewWrap && els.annEditImgPreview) {
      if (annDraftImg) {
        els.annEditImgPreview.src = annDraftImg;
        els.annEditImgPreviewWrap.classList.remove('hidden');
      } else {
        els.annEditImgPreview.src = '';
        els.annEditImgPreviewWrap.classList.add('hidden');
      }
    }
    if (els.annEditAudioPreviewWrap && els.annEditAudioPreview) {
      if (annDraftAudio) {
        els.annEditAudioPreview.src = annDraftAudio;
        els.annEditAudioPreviewWrap.classList.remove('hidden');
      } else {
        els.annEditAudioPreview.removeAttribute('src');
        els.annEditAudioPreviewWrap.classList.add('hidden');
      }
    }
    if (els.annEditFilePreviewWrap && els.annEditFilePreviewInfo) {
      if (annDraftFile && annDraftFile.data) {
        const info = typeof getFileBadgeInfo === 'function' ? getFileBadgeInfo(annDraftFile.name) : { label: '📄 დოკუმენტი' };
        const kb = Math.max(1, Math.round((annDraftFile.data.length * 0.75) / 1024));
        els.annEditFilePreviewInfo.textContent = `${info.label}: ${annDraftFile.name} (~${kb} KB)`;
        els.annEditFilePreviewWrap.classList.remove('hidden');
      } else {
        els.annEditFilePreviewInfo.textContent = '';
        els.annEditFilePreviewWrap.classList.add('hidden');
      }
    }
  }

  function stopAnnAudioRecorder(cancel = false) {
    clearInterval(annRecTimer);
    annRecTimer = null;
    annRecCancelled = Boolean(cancel);
    if (annRecorder && annRecorder.state === 'recording') {
      if (cancel) annRecChunks = [];
      try { annRecorder.stop(); } catch {}
    }
    if (annRecStream) {
      annRecStream.getTracks().forEach(t => t.stop());
      annRecStream = null;
    }
    if (els.annEditAudioBtn) els.annEditAudioBtn.textContent = '🎤 აუდიო';
    if (els.annAudioRecStatus) els.annAudioRecStatus.classList.add('hidden');
  }

  function closeAdminAnnouncementEditor() {
    stopAnnAudioRecorder(true);
    if (els.announcementEditorModal) els.announcementEditorModal.classList.add('hidden');
  }

  function openAdminAnnouncementEditor(editId = '') {
    if (!canEditSharedCong()) {
      showToast('განცხადების დაწერის უფლება არ გაქვთ');
      return;
    }
    if (!els.announcementEditorModal) return;
    const target = editId ? currentAnnouncementsList.find(a => a.id === editId) : null;
    if (els.annEditIdInput) els.annEditIdInput.value = target ? target.id : '';
    if (els.annEditorModalTitle) {
      els.annEditorModalTitle.textContent = target ? '✏️ განცხადების შესწორება' : '📢 ახალი განცხადება';
    }
    if (els.annEditText) els.annEditText.value = target ? (target.text || '') : '';
    if (els.annEditExpiryInput) els.annEditExpiryInput.value = target ? (target.expiresAt || '') : '';
    if (els.annEditClearAllBtn) els.annEditClearAllBtn.classList.toggle('hidden', !target);
    annDraftImg = target ? (target.image || '') : '';
    annDraftAudio = target ? (target.audio || '') : '';
    annDraftFile = target && target.file ? { ...target.file } : null;
    refreshAnnEditorPreviews();
    els.announcementEditorModal.classList.remove('hidden');
    setTimeout(() => {
      if (els.annEditText) els.annEditText.focus();
    }, 80);
  }

  async function deleteSingleAnnouncement(id) {
    if (!id || !canEditSharedCong()) return;
    if (!confirm('ნამდვილად გსურთ ამ განცხადების წაშლა?')) return;
    const nextList = currentAnnouncementsList.filter(a => a.id !== id);
    const payload = buildAnnouncementsCloudPayload(nextList);
    lastLocalSharedSaveMs = Date.now();
    try {
      await window.CloudSync.saveSharedCongregation(payload);
      applyAnnouncementUI(payload);
      if (els.adminAnnouncementInput) els.adminAnnouncementInput.value = payload.announcement;
      setAdminAnnouncementImgUI(payload.announcementImage);
      renderProgram();
      showToast('განცხადება წაიშალა 🗑️');
    } catch {
      showToast('წაშლა ვერ მოხერხდა');
    }
  }

  if (els.closeAnnEditorModalBtn) els.closeAnnEditorModalBtn.addEventListener('click', closeAdminAnnouncementEditor);
  if (els.announcementEditorModal) {
    els.announcementEditorModal.addEventListener('click', (e) => {
      if (e.target === els.announcementEditorModal) closeAdminAnnouncementEditor();
    });
  }

  if (els.annEmojiBar && els.annEditText) {
    els.annEmojiBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.ann-emoji-btn');
      if (!btn) return;
      const emoji = btn.textContent || '';
      const ta = els.annEditText;
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, start) + emoji + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = start + emoji.length;
      ta.focus();
    });
  }

  if (els.annEditImgInput) {
    els.annEditImgInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        annDraftImg = await compressMapImage(file);
        refreshAnnEditorPreviews();
        showToast('ფოტო დამატებულია ✓');
      } catch {
        showToast('ფოტოს ჩატვირთვა ვერ მოხერხდა');
      }
      e.target.value = '';
    });
  }
  if (els.annEditImgClearBtn) {
    els.annEditImgClearBtn.addEventListener('click', () => {
      annDraftImg = '';
      refreshAnnEditorPreviews();
    });
  }

  if (els.annEditAudioBtn) {
    els.annEditAudioBtn.addEventListener('click', async () => {
      if (annRecorder && annRecorder.state === 'recording') {
        stopAnnAudioRecorder(false);
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        showToast('ხმის ჩაწერა ამ ბრაუზერში არ მუშაობს');
        return;
      }
      try {
        annRecStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
        const opts = mime ? { mimeType: mime, audioBitsPerSecond: 20000 } : { audioBitsPerSecond: 20000 };
        annRecorder = new MediaRecorder(annRecStream, opts);
        annRecChunks = [];
        annRecSeconds = 0;
        annRecCancelled = false;

        annRecorder.ondataavailable = (ev) => {
          if (!annRecCancelled && ev.data && ev.data.size > 0) annRecChunks.push(ev.data);
        };
        annRecorder.onstop = () => {
          const wasCancelled = annRecCancelled;
          const chunks = annRecChunks;
          const recMime = (annRecorder && annRecorder.mimeType) || 'audio/webm';
          if (wasCancelled || !chunks.length) return;
          const blob = new Blob(chunks, { type: recMime });
          const reader = new FileReader();
          reader.onload = () => {
            const url = String(reader.result || '');
            if (url.length > 700000) {
              showToast('აუდიო ძალიან გრძელია (მაქს. ~2 წთ)');
              return;
            }
            annDraftAudio = url;
            refreshAnnEditorPreviews();
            showToast('აუდიო მზადაა ✓');
          };
          reader.readAsDataURL(blob);
        };

        annRecorder.start();
        els.annEditAudioBtn.textContent = '⏹️ გაჩერება';
        if (els.annAudioRecStatus) {
          els.annAudioRecStatus.textContent = '🔴 ჩაწერა: 0:00 (დააჭირეთ გასაჩერებლად)';
          els.annAudioRecStatus.classList.remove('hidden');
        }
        annRecTimer = setInterval(() => {
          annRecSeconds++;
          const m = Math.floor(annRecSeconds / 60);
          const s = String(annRecSeconds % 60).padStart(2, '0');
          if (els.annAudioRecStatus) {
            els.annAudioRecStatus.textContent = `🔴 ჩაწერა: ${m}:${s} (დააჭირეთ გასაჩერებლად)`;
          }
          if (annRecSeconds >= 120) stopAnnAudioRecorder(false);
        }, 1000);
      } catch {
        showToast('მიკროფონზე წვდომა ვერ მოხერხდა');
        stopAnnAudioRecorder(true);
      }
    });
  }
  if (els.annEditAudioClearBtn) {
    els.annEditAudioClearBtn.addEventListener('click', () => {
      annDraftAudio = '';
      refreshAnnEditorPreviews();
    });
  }

  if (els.annEditFileInput) {
    els.annEditFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 600 * 1024) {
        showToast('ფაილი ძალიან დიდია (მაქს. 600 KB)');
        e.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        annDraftFile = {
          name: file.name.slice(0, 160),
          mime: file.type || 'application/octet-stream',
          data: String(reader.result || '')
        };
        refreshAnnEditorPreviews();
        showToast('ფაილი დამატებულია ✓');
      };
      reader.onerror = () => showToast('ფაილის წაკითხვა ვერ მოხერხდა');
      reader.readAsDataURL(file);
      e.target.value = '';
    });
  }
  if (els.annEditFileClearBtn) {
    els.annEditFileClearBtn.addEventListener('click', () => {
      annDraftFile = null;
      refreshAnnEditorPreviews();
    });
  }

  if (els.annEditClearAllBtn) {
    els.annEditClearAllBtn.addEventListener('click', async () => {
      const id = els.annEditIdInput ? els.annEditIdInput.value : '';
      if (!id) return;
      closeAdminAnnouncementEditor();
      await deleteSingleAnnouncement(id);
    });
  }

  if (els.annEditorForm) {
    els.annEditorForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      stopAnnAudioRecorder(true);
      const editId = els.annEditIdInput ? els.annEditIdInput.value.trim() : '';
      const newText = els.annEditText ? els.annEditText.value.trim() : '';
      const expiresAt = els.annEditExpiryInput ? els.annEditExpiryInput.value.trim() : '';
      if (!newText && !annDraftImg && !annDraftAudio && !annDraftFile) {
        showToast('გთხოვთ ჩაწეროთ ტექსტი ან დაამატოთ დანართი');
        return;
      }
      const existing = editId ? currentAnnouncementsList.find(a => a.id === editId) : null;
      const newItem = {
        id: existing ? existing.id : ('ann-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6)),
        text: newText,
        image: annDraftImg,
        audio: annDraftAudio,
        file: annDraftFile || null,
        createdAt: existing ? existing.createdAt : Date.now(),
        expiresAt
      };
      const nextList = existing
        ? currentAnnouncementsList.map(a => (a.id === editId ? newItem : a))
        : [newItem, ...currentAnnouncementsList];
      const totalSize = JSON.stringify(nextList).length;
      if (totalSize > 850000) {
        showToast('განცხადებების ჯამური ზომა ძალიან დიდია (მაქს. ~640 KB). წაშალეთ ძველი ფოტო/ფაილი.');
        return;
      }
      const payload = buildAnnouncementsCloudPayload(nextList);
      lastLocalSharedSaveMs = Date.now();
      try {
        await window.CloudSync.saveSharedCongregation(payload);
        applyAnnouncementUI(payload);
        if (els.adminAnnouncementInput) els.adminAnnouncementInput.value = payload.announcement;
        setAdminAnnouncementImgUI(payload.announcementImage);
        renderProgram();
        closeAdminAnnouncementEditor();
        showToast(existing ? 'განცხადება განახლდა ✓' : 'ახალი განცხადება დაემატა 📢');
      } catch {
        showToast('გამოქვეყნება ვერ მოხერხდა');
      }
    });
  }

  els.programView.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-announcement-new]') || e.target.closest('[data-open-announcement-edit]')) {
      openAdminAnnouncementEditor('');
      return;
    }
    const editBtn = e.target.closest('[data-edit-ann-id]');
    if (editBtn) {
      openAdminAnnouncementEditor(editBtn.dataset.editAnnId);
      return;
    }
    const delBtn = e.target.closest('[data-del-ann-id]');
    if (delBtn) {
      deleteSingleAnnouncement(delBtn.dataset.delAnnId);
      return;
    }
    const annImgEl = e.target.closest('[data-prog-ann-img]');
    if (annImgEl && annImgEl.src) {
      openImageViewer('📢 კრების განცხადება', [annImgEl.src], 0);
      return;
    }
    const dailyBtn = e.target.closest('[data-daily-toggle]');
    if (dailyBtn) {
      const iso = dailyBtn.dataset.dailyToggle;
      if (!state.dailyTextDone) state.dailyTextDone = {};
      state.dailyTextDone[iso] = !state.dailyTextDone[iso];
      saveState();
      renderProgram();
    }
  });

  if (els.personalBibleView) {
    els.personalBibleView.addEventListener('click', (e) => {
      const bpRoot = els.personalBibleView;
      const yBtn = e.target.closest('[data-bp-years]');
      if (yBtn) {
        const years = parseInt(yBtn.dataset.bpYears, 10);
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, doneDays: {} };
        state.biblePlan.years = years;
        state.biblePlan.currentDay = 1;
        state.biblePlan.planPicked = true;
        bpForceShowYears = false;
        saveState();
        renderBibleReading();
        return;
      }
      if (e.target.closest('[data-bp-change-plan]')) {
        bpForceShowYears = !bpForceShowYears;
        renderBibleReading();
        return;
      }
      if (e.target.closest('[data-bp-reset]')) {
        if (!confirm('ნამდვილად გსურთ ბიბლიის კითხვის გეგმის განულება და ახლიდან არჩევა?')) return;
        state.biblePlan = {
          years: 1,
          currentDay: 1,
          startDate: getTodayIsoLocal(),
          doneDays: {},
          planPicked: false
        };
        bpForceShowYears = true;
        bpShowAllBooks = false;
        bpSelectedBookIdx = null;
        saveState();
        renderBibleReading();
        showToast('გეგმა განულდა — აირჩიეთ სასურველი წელი 🔄');
        return;
      }
      const navBtn = e.target.closest('[data-bp-nav]');
      if (navBtn) {
        const delta = parseInt(navBtn.dataset.bpNav, 10);
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, doneDays: {} };
        const totalDays = (state.biblePlan.years || 1) * 365;
        state.biblePlan.currentDay = Math.max(1, Math.min(totalDays, (state.biblePlan.currentDay || 1) + delta));
        saveState();
        renderBibleReading();
        return;
      }
      const togBtn = e.target.closest('[data-bp-toggle]');
      if (togBtn) {
        const day = parseInt(togBtn.dataset.bpToggle, 10);
        const listEl = bpRoot.querySelector('.bp-list-wrap');
        const prevScroll = listEl ? listEl.scrollTop : 0;
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: getTodayIsoLocal(), doneDays: {} };
        const y = state.biblePlan.years || 1;
        if (!state.biblePlan.doneDays) state.biblePlan.doneDays = {};
        if (!state.biblePlan.doneDays[y]) state.biblePlan.doneDays[y] = {};
        state.biblePlan.doneDays[y][day] = !state.biblePlan.doneDays[y][day];
        saveState();
        renderBibleReading();
        const newListEl = bpRoot.querySelector('.bp-list-wrap');
        if (newListEl) newListEl.scrollTop = prevScroll;
        return;
      }
      if (e.target.closest('[data-bp-first-behind]')) {
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: getTodayIsoLocal(), doneDays: {} };
        const y = state.biblePlan.years || 1;
        const totalDays = y * 365;
        const todayDay = getBibleDayForToday(state.biblePlan.startDate, totalDays);
        const dm = (state.biblePlan.doneDays && state.biblePlan.doneDays[y]) || {};
        for (let d = 1; d < todayDay; d++) {
          if (!dm[d]) {
            state.biblePlan.currentDay = d;
            saveState();
            renderBibleReading();
            const rowEl = bpRoot.querySelector(`[data-bp-row="${d}"]`);
            if (rowEl) rowEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
            return;
          }
        }
        return;
      }
      const shiftBtn = e.target.closest('[data-bp-shift]');
      if (shiftBtn) {
        const delta = parseInt(shiftBtn.dataset.bpShift, 10);
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: getTodayIsoLocal(), doneDays: {} };
        const totalDays = (state.biblePlan.years || 1) * 365;
        state.biblePlan.currentDay = Math.max(1, Math.min(totalDays, (state.biblePlan.currentDay || 1) + delta));
        saveState();
        renderBibleReading();
        return;
      }
      if (e.target.closest('[data-bp-today]')) {
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: getTodayIsoLocal(), doneDays: {} };
        const totalDays = (state.biblePlan.years || 1) * 365;
        const tDay = getBibleDayForToday(state.biblePlan.startDate, totalDays);
        state.biblePlan.currentDay = tDay;
        saveState();
        renderBibleReading();
        const rowEl = bpRoot.querySelector(`[data-bp-row="${tDay}"]`);
        if (rowEl) rowEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      if (e.target.closest('[data-bp-toggle-books]')) {
        bpShowAllBooks = !bpShowAllBooks;
        renderBibleReading();
        return;
      }
      if (e.target.closest('[data-bp-start-from-pick]')) {
        const bookEl = bpRoot.querySelector('[data-bp-book-select]');
        const chapEl = bpRoot.querySelector('[data-bp-chap-select]');
        const bi = bookEl ? parseInt(bookEl.value, 10) : (bpSelectedBookIdx || 0);
        const ch = chapEl ? parseInt(chapEl.value, 10) : (bpSelectedChapNum || 1);
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: getTodayIsoLocal(), startOffset: 0, doneDays: {}, planPicked: true };
        const y = state.biblePlan.years || 1;
        state.biblePlan.startOffset = getGlobalChapterIndex(bi, ch);
        state.biblePlan.startDate = getTodayIsoLocal();
        state.biblePlan.currentDay = 1;
        if (!state.biblePlan.doneDays) state.biblePlan.doneDays = {};
        state.biblePlan.doneDays[y] = {};
        state.biblePlan.planPicked = true;
        bpForceShowYears = false;
        bpShowAllBooks = false;
        bpSelectedBookIdx = bi;
        bpSelectedChapNum = ch;
        saveState();
        renderBibleReading();
        showToast(`გეგმა დაიწყო: ${BIBLE_BOOKS_KA[bi][0]} ${ch}-დან 📖`);
        return;
      }
      const pickBookBtn = e.target.closest('[data-bp-pick-book]');
      if (pickBookBtn) {
        bpSelectedBookIdx = parseInt(pickBookBtn.dataset.bpPickBook, 10);
        bpSelectedChapNum = 1;
        renderBibleReading();
        return;
      }
      const pickChapBtn = e.target.closest('[data-bp-pick-chap]');
      if (pickChapBtn) {
        const [bStr, cStr] = pickChapBtn.dataset.bpPickChap.split(':');
        bpSelectedBookIdx = parseInt(bStr, 10);
        bpSelectedChapNum = parseInt(cStr, 10);
        renderBibleReading();
      }
    });

    els.personalBibleView.addEventListener('change', (e) => {
      const bpRoot = els.personalBibleView;
      const startInp = e.target.closest('[data-bp-start-date]');
      if (startInp && startInp.value) {
        if (!state.biblePlan) state.biblePlan = { years: 1, currentDay: 1, startDate: startInp.value, startOffset: 0, doneDays: {} };
        state.biblePlan.startDate = startInp.value;
        const totalDays = (state.biblePlan.years || 1) * 365;
        state.biblePlan.currentDay = getBibleDayForToday(state.biblePlan.startDate, totalDays);
        saveState();
        renderBibleReading();
        return;
      }
      const bookSel = e.target.closest('[data-bp-book-select]');
      if (bookSel) {
        bpSelectedBookIdx = parseInt(bookSel.value, 10);
        bpSelectedChapNum = 1;
        renderBibleReading();
        return;
      }
      const chapSel = e.target.closest('[data-bp-chap-select]');
      if (chapSel) {
        const bookEl = bpRoot.querySelector('[data-bp-book-select]');
        bpSelectedBookIdx = bookEl ? parseInt(bookEl.value, 10) : (bpSelectedBookIdx || 0);
        bpSelectedChapNum = parseInt(chapSel.value, 10);
        renderBibleReading();
      }
    });
  }

  function getSongVideoUrl(val) {
    const m = String(val || '').match(/\d+/);
    if (!m) return '';
    const track = parseInt(m[0], 10);
    if (!track || track < 1 || track > 200) return '';
    return `https://www.jw.org/finder?wtlocale=GE&lank=pub-sjjm_${track}_VIDEO`;
  }

  const WT_WEEK_DOCIDS = {
    '2026-48': '2026565', '2026-49': '2026566', '2026-50': '2026601',
    '2026-51': '2026602', '2026-52': '2026604', '2026-53': '2026605',
    '2027-1': '2026642', '2027-2': '2026643', '2027-3': '2026645',
    '2027-4': '2026646', '2027-5': '2026682', '2027-6': '2026683',
    '2027-7': '2026684', '2027-8': '2026685', '2027-9': '2027243',
    '2027-10': '2027244', '2027-11': '2027242', '2027-12': '2027245',
    '2027-13': '2027246', '2027-14': '2027282', '2027-15': '2027284',
    '2027-16': '2027285', '2027-17': '2027286'
  };

  function getWatchtowerWeekUrl(p) {
    if (p && p.watchtowerLink && p.watchtowerLink.trim() && !/\/wol\/meetings\//i.test(p.watchtowerLink)) {
      return p.watchtowerLink.trim();
    }
    const rawDate = ((p && p.weekendDate) || (p && p.weekTitle) || '').trim();
    let targetDate = null;
    if (rawDate) {
      const isoMatch = rawDate.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (isoMatch) {
        targetDate = new Date(parseInt(isoMatch[1], 10), parseInt(isoMatch[2], 10) - 1, parseInt(isoMatch[3], 10));
      } else {
        const mIdx = MONTHS_KA.findIndex(m => rawDate.includes(m));
        if (mIdx >= 0) {
          const now = new Date();
          const dayMatch = rawDate.match(/(\d{1,2})/);
          const yearMatch = rawDate.match(/(\d{4})/);
          const y = yearMatch ? parseInt(yearMatch[1], 10) : now.getFullYear();
          const d = dayMatch ? parseInt(dayMatch[1], 10) : 1;
          targetDate = new Date(y, mIdx, d);
          if (!yearMatch && (now.getTime() - targetDate.getTime()) > 180 * 86400000) {
            targetDate = new Date(y + 1, mIdx, d);
          }
        }
      }
    }
    if (!targetDate || isNaN(targetDate.getTime())) {
      targetDate = new Date();
    }
    // Calculate ISO week number of the study week
    const tmp = new Date(Date.UTC(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const isoYear = tmp.getUTCFullYear();
    const yearStart = new Date(Date.UTC(isoYear, 0, 1));
    const isoWeek = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
    const docId = WT_WEEK_DOCIDS[`${isoYear}-${isoWeek}`];
    if (docId) {
      return `https://www.jw.org/finder?wtlocale=GE&docid=${docId}`;
    }
    return `https://wol.jw.org/ka/wol/meetings/r20/lp-ge/${isoYear}/${isoWeek}`;
  }

  function getProgramSections(p) {
    if (p && p.sections && typeof p.sections === 'object') {
      const wk = Array.isArray(p.sections.weekend) ? [...p.sections.weekend] : [];
      if (!p.weekendLayoutV3) {
        if (!wk.some(r => (r.label || '').includes('თავმჯდომარე'))) {
          const ptIdx = wk.findIndex(r => (r.label || '').includes('საჯარო'));
          const chairRow = { label: 'თავმჯდომარე:', value: '', purple: false };
          if (ptIdx >= 0) wk.splice(ptIdx, 0, chairRow);
          else wk.unshift(chairRow);
        }
        if (!wk.some(r => (r.label || '').includes('მომხსენებელი'))) {
          const ptIdx = wk.findIndex(r => (r.label || '').includes('საჯარო'));
          const speakerRow = { label: 'მომხსენებელი:', value: '', purple: false };
          if (ptIdx >= 0) wk.splice(ptIdx + 1, 0, speakerRow);
          else wk.push(speakerRow);
        }
        if (!wk.some(r => (r.label || '').includes('ჩამტარებელ'))) {
          const wtIdx = wk.findIndex(r => (r.label || '').includes('საგუშაგო'));
          const condRow = { label: 'ჩამტარებელი:', value: '', purple: false };
          if (wtIdx >= 0) wk.splice(wtIdx + 1, 0, condRow);
          else wk.push(condRow);
        }
        if (!wk.some(r => (r.label || '').includes('წამკითხვ'))) {
          const cIdx = wk.findIndex(r => (r.label || '').includes('ჩამტარებელ'));
          const rRow = { label: 'წამკითხველი:', value: '', purple: false };
          if (cIdx >= 0) wk.splice(cIdx + 1, 0, rRow);
          else wk.push(rRow);
        }
        if (wk.length > 0 && !(wk[wk.length - 1].label || '').includes('ლოცვა')) {
          wk.push({ label: 'ლოცვა:', value: '', purple: false });
        }
      }
      if (!p.weekendLayoutV4) {
        const wtIdx0 = wk.findIndex(r => (r.label || '').includes('საგუშაგო'));
        const hasPublicSong = wk.some((r, idx) => (wtIdx0 < 0 || idx < wtIdx0) && (r.label || '').includes('სიმღერა'));
        if (!hasPublicSong) {
          const spkIdx = wk.findIndex(r => (r.label || '').includes('მომხსენებელი'));
          const ptIdx = wk.findIndex(r => (r.label || '').includes('საჯარო'));
          const pubSongRow = { label: 'სიმღერა:', value: '', purple: false };
          if (spkIdx >= 0) wk.splice(spkIdx + 1, 0, pubSongRow);
          else if (ptIdx >= 0) wk.splice(ptIdx + 1, 0, pubSongRow);
          else wk.unshift(pubSongRow);
        }
        const wtIdx1 = wk.findIndex(r => (r.label || '').includes('საგუშაგო'));
        const afterWtSongs = wk.filter((r, idx) => wtIdx1 >= 0 && idx > wtIdx1 && (r.label || '').includes('სიმღერა'));
        if (afterWtSongs.length < 1) {
          const openSongRow = { label: 'სიმღერა:', value: '', purple: false };
          if (wtIdx1 >= 0) wk.splice(wtIdx1 + 1, 0, openSongRow);
          else wk.push(openSongRow);
        }
        const wtIdx2 = wk.findIndex(r => (r.label || '').includes('საგუშაგო'));
        const afterWtSongs2 = wk.filter((r, idx) => wtIdx2 >= 0 && idx > wtIdx2 && (r.label || '').includes('სიმღერა'));
        if (afterWtSongs2.length < 2) {
          const lastPrayerIdx = wk.length - 1;
          const closeSongRow = { label: 'სიმღერა:', value: '', purple: false };
          if (lastPrayerIdx >= 0 && (wk[lastPrayerIdx].label || '').includes('ლოცვა')) {
            wk.splice(lastPrayerIdx, 0, closeSongRow);
          } else {
            wk.push(closeSongRow);
          }
        }
      }
      if (!p.weekendLayoutV5) {
        const wtIdx = wk.findIndex(r => (r.label || '').includes('საგუშაგო'));
        const pubSongIdx = wk.findIndex((r, idx) => (wtIdx < 0 || idx < wtIdx) && (r.label || '').includes('სიმღერა'));
        const chairIdx = wk.findIndex(r => (r.label || '').includes('თავმჯდომარე'));
        if (pubSongIdx >= 0 && chairIdx >= 0 && pubSongIdx > chairIdx) {
          const [songRow] = wk.splice(pubSongIdx, 1);
          const newChairIdx = wk.findIndex(r => (r.label || '').includes('თავმჯდომარე'));
          wk.splice(newChairIdx, 0, songRow);
        }
      }
      if (!p.weekendLayoutV6) {
        wk.forEach(r => {
          if (r && r.label && r.label.includes('სიმღერა') && (r.label.includes('დასაწყის') || r.label.includes('დაბოლოებ'))) {
            r.label = 'სიმღერა:';
          }
        });
      }
      const isChairOrPrayerLbl = (s) => /თავმჯდომარე|ლოცვა|სიღრმეები|მოხსენება/i.test(String(s || ''));
      const normalizeMidweekRows = (arr) => {
        if (!Array.isArray(arr)) return [];
        const out = [];
        arr.forEach(r => {
          if (!r) return;
          const v2 = typeof r.value2 === 'string' ? r.value2.trim() : '';
          const effColor = r.color || (r.purple ? 'purple' : '');
          const rawRoom = r.room || (r.purple ? 'class2' : (v2 ? 'class1' : ''));
          const effRoom = isChairOrPrayerLbl(r.label) ? '' : rawRoom;
          out.push({
            label: r.label || '',
            value: r.value || '',
            partner: typeof r.partner === 'string' ? r.partner : '',
            link: typeof r.link === 'string' ? r.link : '',
            cardColor: typeof r.cardColor === 'string' ? r.cardColor : '',
            order: Number(r.order) > 0 ? Number(r.order) : 0,
            room: effRoom,
            color: effColor,
            purple: effColor === 'purple',
            hidden: Boolean(r.hidden)
          });
          if (v2 && !isChairOrPrayerLbl(r.label)) {
            out.push({
              label: r.label || '',
              value: v2,
              partner: '',
              room: 'class2',
              color: 'purple',
              purple: true
            });
          }
        });
        for (let i = 0; i < out.length - 1; i++) {
          const cur = out[i];
          const nxt = out[i + 1];
          const normLbl = (s) => String(s || '').trim().replace(/:+$/, '').toLowerCase();
          if (!cur.room && !isChairOrPrayerLbl(cur.label) && nxt.room === 'class2' && normLbl(cur.label) && normLbl(cur.label) === normLbl(nxt.label)) {
            cur.room = 'class1';
          }
        }
        return out;
      };
      const ministryRows = normalizeMidweekRows(p.sections.ministry);
      if (!p.ministryDefaultsV2) {
        const hasLabel = (needle) => ministryRows.some(r => String(r.label || '').includes(needle));
        if (!hasLabel('საუბრის წამოწყება')) {
          ministryRows.unshift(
            { label: 'საუბრის წამოწყება:', value: '', room: 'class1', color: '', purple: false },
            { label: 'საუბრის წამოწყება:', value: '', room: 'class2', color: 'purple', purple: true }
          );
        }
        if (!hasLabel('ინტერესის გაღვივება')) {
          ministryRows.push(
            { label: 'ინტერესის გაღვივება:', value: '', room: 'class1', color: '', purple: false },
            { label: 'ინტერესის გაღვივება:', value: '', room: 'class2', color: 'purple', purple: true }
          );
        }
        if (!hasLabel('საკუთარ მრწამსზე მსჯელობა')) {
          ministryRows.push(
            { label: 'საკუთარ მრწამსზე მსჯელობა:', value: '', room: 'class1', color: '', purple: false },
            { label: 'საკუთარ მრწამსზე მსჯელობა:', value: '', room: 'class2', color: 'purple', purple: true }
          );
        }
      }
      return {
        top: normalizeMidweekRows(p.sections.top),
        treasures: normalizeMidweekRows(p.sections.treasures),
        ministry: ministryRows,
        living: normalizeMidweekRows(p.sections.living),
        weekend: wk
      };
    }
    return {
      top: [
        { label: 'თავმჯდომარე:', value: (p && p.chairman) || '', room: '', color: '', purple: false },
        { label: 'ლოცვა:', value: (p && p.openingPrayer) || '', room: '', color: '', purple: false }
      ],
      treasures: [
        { label: 'მოხსენება (10 წთ):', value: (p && p.treasures) || '', room: '', color: '', purple: false },
        { label: 'ღვთის სიტყვის სიღრმეები:', value: (p && p.gems) || '', room: '', color: '', purple: false },
        { label: 'ბიბლიის კითხვა:', value: [p && p.bibleReading, p && p.bibleReader].filter(Boolean).join(' — '), room: 'class1', color: '', purple: false },
        { label: 'ბიბლიის კითხვა:', value: (p && p.bibleReader2) || '', room: 'class2', color: 'purple', purple: true }
      ],
      ministry: (p && p.ministry)
        ? p.ministry.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
            const is2nd = line.startsWith('2:') || line.startsWith('2.');
            return { label: '', value: is2nd ? line.slice(2).trim() : line, room: is2nd ? 'class2' : 'class1', color: is2nd ? 'purple' : '', purple: is2nd };
          })
        : [
            { label: 'საუბრის წამოწყება:', value: '', room: 'class1', color: '', purple: false },
            { label: 'საუბრის წამოწყება:', value: '', room: 'class2', color: 'purple', purple: true },
            { label: 'ინტერესის გაღვივება:', value: '', room: 'class1', color: '', purple: false },
            { label: 'ინტერესის გაღვივება:', value: '', room: 'class2', color: 'purple', purple: true },
            { label: 'საკუთარ მრწამსზე მსჯელობა:', value: '', room: 'class1', color: '', purple: false },
            { label: 'საკუთარ მრწამსზე მსჯელობა:', value: '', room: 'class2', color: 'purple', purple: true }
          ],
      living: [
        { label: 'თემა:', value: (p && p.living) || '', purple: false },
        { label: 'კრების ბიბლიის შესწავლა:', value: (p && p.congStudy) || '', purple: false },
        { label: 'წამკითხველი:', value: (p && p.studyReader) || '', purple: false },
        { label: 'ლოცვა:', value: (p && p.closingPrayer) || '', purple: false }
      ],
      weekend: [
        { label: 'ლოცვა:', value: (p && p.weekendOpeningPrayer) || '', purple: false },
        { label: 'სიმღერა:', value: '', purple: false },
        { label: 'თავმჯდომარე:', value: (p && p.weekendChairman) || '', purple: false },
        { label: 'საჯარო მოხსენება:', value: (p && p.publicTalk) || '', purple: false },
        { label: 'მომხსენებელი:', value: (p && p.publicSpeaker) || '', purple: false },
        { label: 'საგუშაგო კოშკის განხილვა:', value: (p && p.watchtower) || '', purple: false },
        { label: 'სიმღერა:', value: '', purple: false },
        { label: 'ჩამტარებელი:', value: (p && p.wtConductor) || '', purple: false },
        { label: 'წამკითხველი:', value: (p && p.wtReader) || '', purple: false },
        { label: 'სიმღერა:', value: '', purple: false },
        { label: 'ლოცვა:', value: (p && p.weekendClosingPrayer) || '', purple: false }
      ]
    };
  }

  let draftProgSections = null;

  function renderProgDynSection(secKey) {
    const map = {
      top: els.progTopList,
      treasures: els.progTreasuresList,
      ministry: els.progMinistryList,
      living: els.progLivingList,
      weekend: els.progWeekendList
    };
    const container = map[secKey];
    if (!container || !draftProgSections) return;
    const rows = draftProgSections[secKey] || [];
    const normProgLbl = (s) => String(s || '').trim().replace(/:+$/, '').toLowerCase();
    const colorOptions = [
      { id: '', hex: '#111827', title: 'შავი' },
      { id: 'purple', hex: '#7030a0', title: 'იასამნისფერი' },
      { id: 'blue', hex: '#1d4ed8', title: 'ლურჯი' },
      { id: 'green', hex: '#15803d', title: 'მწვანე' },
      { id: 'red', hex: '#b91c1c', title: 'წითელი' },
      { id: 'orange', hex: '#c2410c', title: 'ნარინჯისფერი' }
    ];
    const buildDots = (effColor) => colorOptions.map(c =>
      `<button type="button" class="prog-color-dot ${effColor === c.id ? 'active' : ''}" data-row-color="${c.id}" style="background:${c.hex};" title="${c.title}" aria-label="${c.title}"></button>`
    ).join('');

    const htmlParts = [];
    const blocks = [];
    for (let idx = 0; idx < rows.length; idx++) {
      const r = rows[idx];
      const effRoom = r.room || (r.purple ? 'class2' : '');
      const effColor = r.color || (r.purple ? 'purple' : '');
      const nxt = rows[idx + 1];
      const nxtRoom = nxt ? (nxt.room || (nxt.purple ? 'class2' : '')) : '';
      const sameLbl = nxt && normProgLbl(r.label) && normProgLbl(r.label) === normProgLbl(nxt.label);

      if (secKey !== 'weekend' && sameLbl && ((effRoom === 'class1' && nxtRoom === 'class2') || (effRoom === 'class2' && nxtRoom === 'class1'))) {
        blocks.push({ start: idx, end: idx + 1, isPair: true });
        idx++;
      } else {
        blocks.push({ start: idx, end: idx, isPair: false });
      }
    }

    for (let bIdx = 0; bIdx < blocks.length; bIdx++) {
      const blk = blocks[bIdx];
      const idx = blk.start;
      const r = rows[idx];
      const effRoom = r.room || (r.purple ? 'class2' : '');
      const effColor = r.color || (r.purple ? 'purple' : '');
      const isFirstBlk = bIdx === 0;
      const isLastBlk = bIdx === blocks.length - 1;
      const moveBtnsHtml = secKey === 'ministry'
        ? `<span class="prog-drag-handle" data-drag-blk="${bIdx}" title="ჩაავლე და გადაიტანე">⋮⋮</span>
          <div class="prog-move-btns">
            <button type="button" class="prog-move-btn" data-move-blk="${bIdx}" data-move-dir="-1" title="ზემოთ აწევა" ${isFirstBlk ? 'disabled' : ''}>▲</button>
            <button type="button" class="prog-move-btn" data-move-blk="${bIdx}" data-move-dir="1" title="ქვემოთ ჩამოწევა" ${isLastBlk ? 'disabled' : ''}>▼</button>
          </div>`
        : '';

      // Grouped dual-class framed box for easy editing (Class 1 + Class 2 under one heading)
      const isMinistrySec = secKey === 'ministry';
      if (blk.isPair) {
        const nxtRoom = rows[idx + 1] ? (rows[idx + 1].room || (rows[idx + 1].purple ? 'class2' : '')) : '';
        const i1 = effRoom === 'class1' ? idx : idx + 1;
        const i2 = effRoom === 'class2' ? idx : idx + 1;
        const r1 = rows[i1];
        const r2 = rows[i2];
        const c1 = r1.color || (r1.purple ? 'purple' : '');
        const c2 = r2.color || (r2.purple ? 'purple' : 'purple');
        const p1Cls = c1 ? `mw-row-preview-${c1}` : '';
        const p2Cls = c2 ? `mw-row-preview-${c2}` : 'mw-row-preview-purple';
        const pairHeading = r1.label || r2.label || '';
        const isBibleReadPair = /ბიბლიის კითხვა/i.test(pairHeading);
        const useFramedCards = isMinistrySec || isBibleReadPair;
        const pairGrpCls = (pairHeading.includes('ინტერესის გაღვივება') || isBibleReadPair)
          ? 'prog-pair-grp-blue'
          : (pairHeading.includes('მრწამს')
            ? 'prog-pair-grp-green'
            : (pairHeading.includes('საუბრის წამოწყება') ? 'prog-pair-grp-amber' : ''));
        const buildPairInputs = (rowObj) => isMinistrySec
          ? `<div class="prog-pair-grid">
              <div class="prog-pair-grid-cell"><input class="prog-dyn-val" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(rowObj.value || '')}"></div>
              <div class="prog-pair-grid-cell"><input class="prog-dyn-partner" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(rowObj.partner || '')}"></div>
            </div>`
          : `<input class="prog-dyn-val" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(rowObj.value || '')}">`;
        const pairHidden = isMinistrySec && Boolean(r1.hidden && r2.hidden);
        const visToggleHtml = isMinistrySec
          ? `<label class="prog-pair-vis-toggle" title="გამოჩნდეს პროგრამაში">
              <input type="checkbox" class="prog-pair-vis-cb" data-vis-idx1="${i1}" data-vis-idx2="${i2}" ${pairHidden ? '' : 'checked'}>
              <span>${pairHidden ? 'დამალულია' : 'ჩანს'}</span>
            </label>`
          : '';
        htmlParts.push(`
        <div class="prog-pair-box prog-pair-${secKey} ${pairGrpCls} ${pairHidden ? 'prog-pair-hidden' : ''}" data-blk-idx="${bIdx}">
          <div class="prog-pair-head">
            ${moveBtnsHtml}
            ${visToggleHtml}
            <input class="prog-pair-label" data-pair-idx1="${i1}" data-pair-idx2="${i2}" type="text" placeholder="დავალების დასახელება" value="${escapeHtml(pairHeading)}">
            ${(isMinistrySec || isBibleReadPair) ? '<button class="prog-inline-save-icon" type="button" data-inline-save="1" title="შენახვა (დახურვის გარეშე)">💾</button>' : ''}
            <button class="icon-btn" type="button" data-del-prog-pair="${i1},${i2}" style="color:var(--danger);" title="მთლიანი დავალების წაშლა">✕</button>
          </div>
          <div class="prog-pair-body">
            <div class="prog-pair-row ${useFramedCards ? 'prog-pair-row-grid prog-pair-class-card prog-pair-class-card-1' : ''} ${p1Cls}" data-sec="${secKey}" data-idx="${i1}">
              <div class="prog-pair-main">
                <span class="prog-pair-badge prog-pair-badge-1">პირველი კლასი</span>
                ${buildPairInputs(r1)}
              </div>
              <div class="prog-pair-foot">
                <div class="prog-color-group">${buildDots(c1)}</div>
                <button class="prog-mini-del" type="button" data-del-prog-row="${i1}" title="მხოლოდ 1-ლი კლასის წაშლა">✕</button>
              </div>
            </div>
            <div class="prog-pair-row prog-pair-row-2 ${useFramedCards ? 'prog-pair-row-grid prog-pair-class-card prog-pair-class-card-2' : ''} ${p2Cls}" data-sec="${secKey}" data-idx="${i2}">
              <div class="prog-pair-main">
                <span class="prog-pair-badge prog-pair-badge-2">მეორე კლასი</span>
                ${buildPairInputs(r2)}
              </div>
              <div class="prog-pair-foot">
                <div class="prog-color-group">${buildDots(c2)}</div>
                <button class="prog-mini-del" type="button" data-del-prog-row="${i2}" title="მხოლოდ მე-2 კლასის წაშლა">✕</button>
              </div>
            </div>
          </div>
        </div>`);
        continue;
      }

      let extraBefore = '';
      let extraAfter = '';
      if (secKey === 'weekend') {
        const lbl = r.label || '';
        const wtIdx = rows.findIndex(pr => (pr.label || '').includes('საგუშაგო'));
        const isFirstPubSong = lbl.includes('სიმღერა') && (wtIdx < 0 || idx < wtIdx);
        const hasPubSongBefore = rows.slice(0, idx).some((pr, pi) => (wtIdx < 0 || pi < wtIdx) && (pr.label || '').includes('სიმღერა'));
        if (isFirstPubSong || (lbl.includes('თავმჯდომარე') && !hasPubSongBefore)) {
          extraBefore = '<div class="prog-edit-subhead">🎙️ საჯარო</div>';
        } else if (lbl.includes('საგუშაგო')) {
          extraBefore = '<div class="prog-edit-divider"></div><div class="prog-edit-subhead wt">📖 საგუშაგო კოშკის შესწავლა</div>';
        }
        if (lbl.includes('მომხსენებელი') && !(rows[idx + 1] && (rows[idx + 1].label || '').includes('საგუშაგო'))) {
          extraAfter = '<div class="prog-edit-divider"></div>';
        }
      }
      const dotsHtml = buildDots(effColor);
      const previewCls = effColor ? `mw-row-preview-${effColor}` : '';
      const roomCardCls = effRoom === 'class2' ? 'prog-room-card-2' : '';
      const valPlaceholder = effRoom === 'class1'
        ? '1-ლი კლასი: სახელი და გვარი'
        : (effRoom === 'class2' ? 'მე-2 კლასი: სახელი და გვარი' : 'სახელი / თემა');
      const isRowChairPrayer = /თავმჯდომარე|ლოცვა|სიღრმეები|მოხსენება/i.test(String(r.label || ''));
      const roomBtnsHtml = (secKey !== 'weekend' && secKey !== 'living' && !isRowChairPrayer)
        ? `<div class="prog-room-group">
            <button type="button" class="prog-room-btn ${effRoom === '' ? 'active' : ''}" data-row-room="" title="კლასის გარეშე">—</button>
            <button type="button" class="prog-room-btn ${effRoom === 'class1' ? 'active' : ''}" data-row-room="class1">პირველი კლასი</button>
            <button type="button" class="prog-room-btn prog-room-btn-2 ${effRoom === 'class2' ? 'active' : ''}" data-row-room="class2">მეორე კლასი</button>
          </div>`
        : '';
      const isLivingTopic = secKey === 'living' && /თემა|შესწავლა/i.test(String(r.label || ''));
      const singleValHtml = isMinistrySec
        ? `<div class="prog-pair-grid prog-pair-grid-single">
            <div class="prog-pair-grid-cell"><input class="prog-dyn-val" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(r.value || '')}"></div>
            <div class="prog-pair-grid-cell"><input class="prog-dyn-partner" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(r.partner || '')}"></div>
          </div>`
        : (isLivingTopic
          ? `<div class="prog-pair-grid prog-pair-grid-single">
              <div class="prog-pair-grid-cell"><input class="prog-dyn-val" type="text" placeholder="თემა / სათაური" value="${escapeHtml(r.value || '')}"></div>
              <div class="prog-pair-grid-cell"><input class="prog-dyn-partner" type="text" placeholder="ჩამტარებელი" value="${escapeHtml(r.partner || '')}"></div>
            </div>`
          : `<input class="prog-dyn-val" type="text" placeholder="${valPlaceholder}" value="${escapeHtml(r.value || '')}">`);
      const singleHidden = isMinistrySec && Boolean(r.hidden);
      const singleVisHtml = isMinistrySec
        ? `<label class="prog-pair-vis-toggle" title="გამოჩნდეს პროგრამაში">
            <input type="checkbox" class="prog-row-vis-cb" data-vis-idx="${idx}" ${singleHidden ? '' : 'checked'}>
            <span>${singleHidden ? 'დამალულია' : 'ჩანს'}</span>
          </label>`
        : '';
      htmlParts.push(`${extraBefore}
      <div class="prog-dyn-row prog-dyn-card ${previewCls} ${roomCardCls} ${singleHidden ? 'prog-pair-hidden' : ''}" data-sec="${secKey}" data-idx="${idx}" data-blk-idx="${bIdx}">
        <div class="prog-dyn-top">
          ${moveBtnsHtml}
          ${singleVisHtml}
          <input class="prog-dyn-label" type="text" placeholder="დასახელება" value="${escapeHtml(r.label || '')}">
          ${singleValHtml}
          <button class="icon-btn" type="button" data-del-prog-row="${idx}" style="color:var(--danger);" title="წაშლა">✕</button>
        </div>
        <div class="prog-dyn-controls">
          ${roomBtnsHtml}
          <div class="prog-color-group">${dotsHtml}</div>
        </div>
      </div>${extraAfter}`);
    }
    if (secKey === 'top' || secKey === 'treasures' || secKey === 'living' || secKey === 'weekend') {
      htmlParts.push(`<div class="prog-sec-inline-save-wrap"><button type="button" class="prog-inline-save-btn" data-inline-save="1">💾 შენახვა (დახურვის გარეშე)</button></div>`);
    }
    container.innerHTML = htmlParts.join('');

    container.querySelectorAll('[data-inline-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        saveProgramDraft(false);
        const orig = btn.textContent;
        btn.textContent = orig.includes('შენახვა') ? '✓ შენახულია' : '✓';
        btn.classList.add('saved');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('saved');
        }, 1200);
      });
    });

    const focusProgRowVal = (targetIdx) => {
      const targetEl = container.querySelector(`[data-idx="${targetIdx}"] .prog-dyn-val`);
      if (targetEl) {
        targetEl.focus();
        targetEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    };

    // Bind reorder up/down buttons for assignment blocks
    container.querySelectorAll('[data-move-blk]').forEach(btn => {
      btn.addEventListener('click', () => {
        const bIdx = parseInt(btn.dataset.moveBlk, 10);
        const dir = parseInt(btn.dataset.moveDir, 10);
        const targetIdx = bIdx + dir;
        if (targetIdx < 0 || targetIdx >= blocks.length) return;
        const list = draftProgSections[secKey];
        const blockSlices = blocks.map(b => list.slice(b.start, b.end + 1));
        const moved = blockSlices[bIdx];
        blockSlices[bIdx] = blockSlices[targetIdx];
        blockSlices[targetIdx] = moved;
        draftProgSections[secKey] = blockSlices.flat();
        renderProgDynSection(secKey);
      });
    });

    // Bind drag-and-drop reorder handle (works on both desktop mouse and mobile touch)
    if (secKey === 'ministry') {
      const clearDropHints = () => {
        container.querySelectorAll('.prog-blk-drop-before, .prog-blk-drop-after, .prog-blk-dragging')
          .forEach(el => el.classList.remove('prog-blk-drop-before', 'prog-blk-drop-after', 'prog-blk-dragging'));
      };
      container.querySelectorAll('[data-drag-blk]').forEach(handle => {
        handle.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          const fromIdx = parseInt(handle.dataset.dragBlk, 10);
          const dragEl = handle.closest('[data-blk-idx]');
          if (!dragEl) return;
          e.preventDefault();
          try { handle.setPointerCapture(e.pointerId); } catch {}
          clearDropHints();
          dragEl.classList.add('prog-blk-dragging');
          const startY = e.clientY;
          let targetIdx = fromIdx;
          let dropAfter = false;

          const onMove = (ev) => {
            const dy = ev.clientY - startY;
            dragEl.style.transform = `translateY(${dy}px) scale(1.02)`;
            const items = Array.from(container.querySelectorAll(':scope > [data-blk-idx]'));
            let found = null;
            for (const item of items) {
              if (item === dragEl) continue;
              const rect = item.getBoundingClientRect();
              if (ev.clientY <= rect.bottom) {
                found = { item, rect };
                break;
              }
            }
            items.forEach(el => el.classList.remove('prog-blk-drop-before', 'prog-blk-drop-after'));
            if (!found) {
              const others = items.filter(el => el !== dragEl);
              if (others.length > 0) {
                const last = others[others.length - 1];
                targetIdx = parseInt(last.dataset.blkIdx, 10);
                dropAfter = true;
                last.classList.add('prog-blk-drop-after');
              }
            } else {
              targetIdx = parseInt(found.item.dataset.blkIdx, 10);
              const mid = found.rect.top + found.rect.height / 2;
              dropAfter = ev.clientY > mid;
              found.item.classList.add(dropAfter ? 'prog-blk-drop-after' : 'prog-blk-drop-before');
            }
          };

          const onUp = () => {
            handle.removeEventListener('pointermove', onMove);
            handle.removeEventListener('pointerup', onUp);
            handle.removeEventListener('pointercancel', onUp);
            dragEl.style.transform = '';
            clearDropHints();
            if (targetIdx === fromIdx) return;
            const list = draftProgSections[secKey];
            const blockSlices = blocks.map(b => list.slice(b.start, b.end + 1));
            const [moved] = blockSlices.splice(fromIdx, 1);
            let insertAt = targetIdx + (dropAfter ? 1 : 0);
            if (fromIdx < insertAt) insertAt--;
            insertAt = Math.max(0, Math.min(blockSlices.length, insertAt));
            if (insertAt === fromIdx) return;
            blockSlices.splice(insertAt, 0, moved);
            draftProgSections[secKey] = blockSlices.flat();
            renderProgDynSection(secKey);
            const landed = container.querySelector(`:scope > [data-blk-idx="${insertAt}"]`);
            if (landed) {
              landed.classList.add('prog-blk-dropped');
              landed.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
              setTimeout(() => landed.classList.remove('prog-blk-dropped'), 900);
            }
          };

          handle.addEventListener('pointermove', onMove);
          handle.addEventListener('pointerup', onUp);
          handle.addEventListener('pointercancel', onUp);
        });
      });
    }

    // Bind grouped dual-class boxes
    container.querySelectorAll('.prog-pair-vis-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const i1 = parseInt(cb.dataset.visIdx1, 10);
        const i2 = parseInt(cb.dataset.visIdx2, 10);
        const hidden = !cb.checked;
        if (draftProgSections[secKey][i1]) draftProgSections[secKey][i1].hidden = hidden;
        if (draftProgSections[secKey][i2]) draftProgSections[secKey][i2].hidden = hidden;
        renderProgDynSection(secKey);
      });
    });
    container.querySelectorAll('.prog-row-vis-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const idx = parseInt(cb.dataset.visIdx, 10);
        if (draftProgSections[secKey][idx]) draftProgSections[secKey][idx].hidden = !cb.checked;
        renderProgDynSection(secKey);
      });
    });
    container.querySelectorAll('.prog-pair-label').forEach(inp => {
      inp.addEventListener('input', (e) => {
        const i1 = parseInt(inp.dataset.pairIdx1, 10);
        const i2 = parseInt(inp.dataset.pairIdx2, 10);
        if (draftProgSections[secKey][i1]) draftProgSections[secKey][i1].label = e.target.value;
        if (draftProgSections[secKey][i2]) draftProgSections[secKey][i2].label = e.target.value;
      });
    });
    container.querySelectorAll('[data-del-prog-pair]').forEach(btn => {
      btn.addEventListener('click', () => {
        const indices = btn.dataset.delProgPair.split(',').map(n => parseInt(n, 10)).sort((a, b) => b - a);
        indices.forEach(i => draftProgSections[secKey].splice(i, 1));
        renderProgDynSection(secKey);
      });
    });
    container.querySelectorAll('.prog-pair-row').forEach(rowEl => {
      const idx = parseInt(rowEl.dataset.idx, 10);
      rowEl.querySelector('.prog-dyn-val').addEventListener('input', (e) => {
        draftProgSections[secKey][idx].value = e.target.value;
      });
      const partnerEl = rowEl.querySelector('.prog-dyn-partner');
      if (partnerEl) {
        partnerEl.addEventListener('input', (e) => {
          draftProgSections[secKey][idx].partner = e.target.value;
        });
      }
      rowEl.querySelectorAll('[data-row-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          const color = btn.dataset.rowColor;
          const row = draftProgSections[secKey][idx];
          row.color = color;
          row.purple = color === 'purple';
          renderProgDynSection(secKey);
        });
      });
      rowEl.querySelector('[data-del-prog-row]').addEventListener('click', () => {
        draftProgSections[secKey].splice(idx, 1);
        renderProgDynSection(secKey);
      });
    });

    // Bind single rows
    container.querySelectorAll('.prog-dyn-row').forEach(rowEl => {
      const idx = parseInt(rowEl.dataset.idx, 10);
      rowEl.querySelector('.prog-dyn-label').addEventListener('input', (e) => {
        draftProgSections[secKey][idx].label = e.target.value;
      });
      rowEl.querySelector('.prog-dyn-val').addEventListener('input', (e) => {
        draftProgSections[secKey][idx].value = e.target.value;
      });
      const partnerEl = rowEl.querySelector('.prog-dyn-partner');
      if (partnerEl) {
        partnerEl.addEventListener('input', (e) => {
          draftProgSections[secKey][idx].partner = e.target.value;
        });
      }
      rowEl.querySelectorAll('[data-row-room]').forEach(btn => {
        btn.addEventListener('click', () => {
          const room = btn.dataset.rowRoom;
          const list = draftProgSections[secKey];
          const row = list[idx];
          const hasVal = Boolean((row.value || '').trim());
          const curRoom = row.room || (row.purple ? 'class2' : '');

          // Keep Class 1 and Class 2 strictly separate — never overwrite the other class's person!
          if (room === 'class2' && curRoom !== 'class2' && (curRoom === 'class1' || hasVal)) {
            row.room = 'class1';
            if (row.color === 'purple') { row.color = ''; row.purple = false; }
            const nxt = list[idx + 1];
            const nxtIsPair = nxt && (nxt.room === 'class2' || nxt.purple) && normProgLbl(nxt.label) === normProgLbl(row.label);
            if (!nxtIsPair) {
              list.splice(idx + 1, 0, { label: row.label || '', value: '', room: 'class2', color: 'purple', purple: true });
            }
            renderProgDynSection(secKey);
            focusProgRowVal(idx + 1);
            return;
          }
          if (room === 'class1' && curRoom === 'class2' && hasVal) {
            const prv = list[idx - 1];
            const prvIsPair = prv && prv.room === 'class1' && normProgLbl(prv.label) === normProgLbl(row.label);
            if (prvIsPair) {
              focusProgRowVal(idx - 1);
              return;
            }
            list.splice(idx, 0, { label: row.label || '', value: '', room: 'class1', color: '', purple: false });
            renderProgDynSection(secKey);
            focusProgRowVal(idx);
            return;
          }

          row.room = room;
          if (room === 'class2' && !row.color) {
            row.color = 'purple';
            row.purple = true;
          } else if (room === 'class1' && row.color === 'purple') {
            row.color = '';
            row.purple = false;
          }
          renderProgDynSection(secKey);
          focusProgRowVal(idx);
        });
      });
      rowEl.querySelectorAll('[data-row-color]').forEach(btn => {
        btn.addEventListener('click', () => {
          const color = btn.dataset.rowColor;
          const row = draftProgSections[secKey][idx];
          row.color = color;
          row.purple = color === 'purple';
          renderProgDynSection(secKey);
        });
      });
      rowEl.querySelector('[data-del-prog-row]').addEventListener('click', () => {
        draftProgSections[secKey].splice(idx, 1);
        renderProgDynSection(secKey);
      });
    });
  }

  document.querySelectorAll('[data-add-prog-sec]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!draftProgSections) return;
      const secKey = btn.dataset.addProgSec;
      if (!Array.isArray(draftProgSections[secKey])) draftProgSections[secKey] = [];
      if (secKey === 'ministry') {
        draftProgSections[secKey].push(
          { label: 'ახალი დავალება:', value: '', partner: '', room: 'class1', color: '', purple: false },
          { label: 'ახალი დავალება:', value: '', partner: '', room: 'class2', color: 'purple', purple: true }
        );
      } else {
        draftProgSections[secKey].push({ label: '', value: '', partner: '', room: '', color: '', purple: false });
      }
      renderProgDynSection(secKey);
    });
  });

  if (els.progCalendarBtn && els.progWeekDatePicker) {
    els.progCalendarBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof els.progWeekDatePicker.showPicker === 'function') {
        try { els.progWeekDatePicker.showPicker(); return; } catch {}
      }
      els.progWeekDatePicker.focus();
      els.progWeekDatePicker.click();
    });
    els.progWeekDatePicker.addEventListener('change', () => {
      const val = els.progWeekDatePicker.value;
      if (!val) return;
      const parts = val.split('-');
      if (parts.length === 3) {
        const mIdx = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        if (MONTHS_KA[mIdx]) {
          els.progWeekTitle.value = `${day} ${MONTHS_KA[mIdx]}`;
        }
      }
    });
  }

  if (els.progWeekendCalBtn && els.progWeekendDatePicker) {
    els.progWeekendCalBtn.addEventListener('click', () => {
      if (typeof els.progWeekendDatePicker.showPicker === 'function') {
        try { els.progWeekendDatePicker.showPicker(); return; } catch {}
      }
      els.progWeekendDatePicker.click();
    });
    els.progWeekendDatePicker.addEventListener('change', () => {
      const val = els.progWeekendDatePicker.value;
      if (!val) return;
      const parts = val.split('-');
      if (parts.length === 3) {
        const mIdx = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        if (MONTHS_KA[mIdx]) {
          els.progWeekendDate.value = `${day} ${MONTHS_KA[mIdx]}`;
        }
      }
    });
  }

  function openProgramModal() {
    const p = state.program || defaultState().program;
    const isWeekend = activeProgTab === 'weekend';
    if (els.programModalTitle) {
      els.programModalTitle.textContent = isWeekend ? '🎙️ საჯარო - საგუშაგო' : '📖 ცხოვრება და მსახურება';
    }
    if (els.progMidweekEditWrap) els.progMidweekEditWrap.classList.toggle('hidden', isWeekend);
    if (els.progWeekendEditWrap) els.progWeekendEditWrap.classList.toggle('hidden', !isWeekend);
    if (els.progWeekTitle) els.progWeekTitle.classList.toggle('hidden', isWeekend);
    if (els.progCalendarBtn && els.progCalendarBtn.parentElement) {
      els.progCalendarBtn.parentElement.classList.toggle('hidden', isWeekend);
    }

    els.progWeekTitle.value = p.weekTitle || '';
    const openingSongEl = document.getElementById('progOpeningSongInput');
    if (openingSongEl) openingSongEl.value = p.openingSong || '';
    const middleSongEl = document.getElementById('progMiddleSongInput');
    if (middleSongEl) middleSongEl.value = p.middleSong || '';
    const closingSongEl = document.getElementById('progClosingSongInput');
    if (closingSongEl) closingSongEl.value = p.closingSong || '';
    if (els.progWeekendDate) els.progWeekendDate.value = p.weekendDate || '';
    draftProgSections = JSON.parse(JSON.stringify(getProgramSections(p)));
    ['top', 'treasures', 'ministry', 'living', 'weekend'].forEach(renderProgDynSection);
    els.progMyAssignment.value = p.myAssignment || '';
    els.progLinkInput.value = p.link || 'https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&docid=202026407';
    if (els.progWatchtowerLinkInput) els.progWatchtowerLinkInput.value = p.watchtowerLink || '';
    els.programModal.classList.remove('hidden');
  }

  if (els.adminOpenProgramBtn) {
    els.adminOpenProgramBtn.addEventListener('click', () => {
      els.adminModal.classList.add('hidden');
      openProgramModal();
    });
  }

  els.closeProgramModalBtn.addEventListener('click', () => els.programModal.classList.add('hidden'));
  els.programModal.addEventListener('click', (e) => {
    if (e.target === els.programModal) els.programModal.classList.add('hidden');
  });

  function saveProgramDraft(closeModal = true) {
    const cleanSec = {};
    for (const k of ['top', 'treasures', 'ministry', 'living', 'weekend']) {
      cleanSec[k] = (draftProgSections && draftProgSections[k] ? draftProgSections[k] : [])
        .map(r => {
          const color = (r.color || (r.purple ? 'purple' : '')).trim();
          const label = (r.label || '').trim();
          const room = /თავმჯდომარე|ლოცვა|სიღრმეები|მოხსენება/i.test(label) ? '' : (r.room || '').trim();
          return {
            label,
            value: (r.value || '').trim(),
            partner: (r.partner || '').trim(),
            link: (r.link || '').trim(),
            cardColor: (r.cardColor || '').trim(),
            order: Number(r.order) > 0 ? Number(r.order) : 0,
            room,
            color,
            purple: color === 'purple',
            hidden: Boolean(r.hidden)
          };
        })
        .filter(r => r.label || r.value || r.partner);
    }
    state.program = {
      ...state.program,
      weekTitle: els.progWeekTitle.value.trim(),
      openingSong: (document.getElementById('progOpeningSongInput') ? document.getElementById('progOpeningSongInput').value.trim() : ((state.program && state.program.openingSong) || '')),
      middleSong: (document.getElementById('progMiddleSongInput') ? document.getElementById('progMiddleSongInput').value.trim() : ((state.program && state.program.middleSong) || '')),
      closingSong: (document.getElementById('progClosingSongInput') ? document.getElementById('progClosingSongInput').value.trim() : ((state.program && state.program.closingSong) || '')),
      weekendDate: els.progWeekendDate ? els.progWeekendDate.value.trim() : '',
      weekendChairMigrated: true,
      weekendSpeakerMigrated: true,
      weekendLayoutV2: true,
      weekendLayoutV3: true,
      weekendLayoutV4: true,
      weekendLayoutV5: true,
      weekendLayoutV6: true,
      ministryDefaultsV2: true,
      sections: cleanSec,
      myAssignment: els.progMyAssignment.value.trim(),
      link: els.progLinkInput.value.trim() || 'https://www.jw.org/finder?srcid=jwlshare&wtlocale=GE&prefer=lang&docid=202026407',
      watchtowerLink: els.progWatchtowerLinkInput ? els.progWatchtowerLinkInput.value.trim() : ((state.program && state.program.watchtowerLink) || '')
    };
    saveState();
    if (canEditSharedCong()) {
      lastLocalSharedSaveMs = Date.now();
      window.CloudSync.saveSharedCongregation({
        programData: state.program,
        weekTitle: state.program.weekTitle,
        progLink: state.program.link
      }).catch(() => {});
    }
    if (closeModal) els.programModal.classList.add('hidden');
    renderProgram();
    showToast(closeModal ? 'პროგრამა შენახულია 📖' : 'შენახულია ✓');
  }

  els.programForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    saveProgramDraft(true);
  });

  // Quick inline edit for opening / middle / closing song numbers (admins only)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.mw-song-edit-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const field = btn.dataset.qeSong || 'openingSong';
    const title = btn.dataset.qeSongTitle || 'სიმღერა';
    const p = state.program || {};
    const existingOverlay = document.getElementById('mwQuickEditOverlay');
    if (existingOverlay) existingOverlay.remove();
    const overlay = document.createElement('div');
    overlay.id = 'mwQuickEditOverlay';
    overlay.className = 'mw-quick-edit-backdrop';
    overlay.innerHTML = `
      <div class="mw-quick-edit-box">
        <h4>✏️ 🎵 ${escapeHtml(title)}</h4>
        <input id="qeSongNum" type="text" inputmode="numeric" placeholder="ჩაწერეთ სიმღერის № (მაგ: 119)" value="${escapeHtml(p[field] || '')}">
        <div class="mw-quick-edit-actions">
          <button type="button" class="btn btn-sm btn-secondary" id="qeCancelBtn">გაუქმება</button>
          <button type="button" class="btn btn-sm btn-primary" id="qeSaveBtn">💾 შენახვა</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay) close(); });
    overlay.querySelector('#qeCancelBtn').addEventListener('click', close);
    overlay.querySelector('#qeSaveBtn').addEventListener('click', () => {
      state.program = { ...state.program, [field]: (overlay.querySelector('#qeSongNum').value || '').trim() };
      saveState();
      if (canEditSharedCong()) {
        lastLocalSharedSaveMs = Date.now();
        window.CloudSync.saveSharedCongregation({
          programData: state.program,
          weekTitle: state.program.weekTitle,
          progLink: state.program.link
        }).catch(() => {});
      }
      close();
      renderProgram();
      showToast('სიმღერა შენახულია ✓');
    });
    const inp = overlay.querySelector('#qeSongNum');
    if (inp) inp.focus();
  });

  // Open JW Library links directly on mobile (Universal/App Links) and in a new tab on desktop
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a.mw-header-song-link, a.mw-wk-link, a.wt-song-link, a.dt-week-link, a.dt-today-btn');
    if (!a || !a.href) return;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    if (!isMobile) {
      e.preventDefault();
      window.open(a.href, '_blank', 'noopener');
    }
  });

  // Inline order dropdown change directly on ministry card headings (admins only)
  document.addEventListener('change', (e) => {
    const sel = e.target.closest('.mw-inline-ord-sel');
    if (!sel) return;
    const lbl = (sel.dataset.ordLbl || '').trim().replace(/:+$/, '').toLowerCase();
    const newOrd = parseInt(sel.value, 10) || 0;
    const list = (state.program && state.program.sections && Array.isArray(state.program.sections.ministry))
      ? state.program.sections.ministry : [];
    list.forEach(r => {
      if (r && String(r.label || '').trim().replace(/:+$/, '').toLowerCase() === lbl) {
        r.order = newOrd;
      }
    });
    saveState();
    if (canEditSharedCong()) {
      lastLocalSharedSaveMs = Date.now();
      window.CloudSync.saveSharedCongregation({
        programData: state.program,
        weekTitle: state.program.weekTitle,
        progLink: state.program.link
      }).catch(() => {});
    }
    renderProgram();
    showToast('რიგითობა შენახულია ✓');
  });

  // Quick inline edit for the week date in the blue header bar (admins only)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.mw-date-edit-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const p = state.program || {};
    const existingOverlay = document.getElementById('mwQuickEditOverlay');
    if (existingOverlay) existingOverlay.remove();
    const overlay = document.createElement('div');
    overlay.id = 'mwQuickEditOverlay';
    overlay.className = 'mw-quick-edit-backdrop';
    overlay.innerHTML = `
      <div class="mw-quick-edit-box">
        <h4>✏️ 📅 შეხვედრის თარიღი</h4>
        <input id="qeWeekDatePick" type="date" style="width:100%;">
        <input id="qeWeekDateText" type="text" placeholder="მაგ: 29 დეკემბერი" value="${escapeHtml(p.weekTitle || '')}">
        <div class="mw-quick-edit-actions">
          <button type="button" class="btn btn-sm btn-secondary" id="qeCancelBtn">გაუქმება</button>
          <button type="button" class="btn btn-sm btn-primary" id="qeSaveBtn">💾 შენახვა</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay) close(); });
    overlay.querySelector('#qeCancelBtn').addEventListener('click', close);
    const datePick = overlay.querySelector('#qeWeekDatePick');
    const dateTxt = overlay.querySelector('#qeWeekDateText');
    datePick.addEventListener('change', () => {
      const val = datePick.value;
      if (!val) return;
      const parts = val.split('-');
      if (parts.length === 3 && MONTHS_KA[parseInt(parts[1], 10) - 1]) {
        dateTxt.value = `${parseInt(parts[2], 10)} ${MONTHS_KA[parseInt(parts[1], 10) - 1]}`;
      }
    });
    overlay.querySelector('#qeSaveBtn').addEventListener('click', () => {
      const nextTitle = (dateTxt.value || '').trim();
      state.program = { ...state.program, weekTitle: nextTitle };
      if (els.progWeekTitle) els.progWeekTitle.value = nextTitle;
      saveState();
      if (canEditSharedCong()) {
        lastLocalSharedSaveMs = Date.now();
        window.CloudSync.saveSharedCongregation({
          programData: state.program,
          weekTitle: state.program.weekTitle,
          progLink: state.program.link
        }).catch(() => {});
      }
      close();
      renderProgram();
      showToast('თარიღი შენახულია ✓');
    });
    dateTxt.focus();
  });

  // Quick inline edit for the week's main JW Library link (admins only)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.mw-wk-link-edit-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const p = state.program || {};
    const existingOverlay = document.getElementById('mwQuickEditOverlay');
    if (existingOverlay) existingOverlay.remove();
    const overlay = document.createElement('div');
    overlay.id = 'mwQuickEditOverlay';
    overlay.className = 'mw-quick-edit-backdrop';
    overlay.innerHTML = `
      <div class="mw-quick-edit-box">
        <h4>✏️ 💎 ღვთის სიტყვის საუნჯე — ბმული</h4>
        <input id="qeWkLink" type="url" placeholder="https://www.jw.org/finder?..." value="${escapeHtml(p.link || '')}">
        <div class="mw-quick-edit-actions">
          <button type="button" class="btn btn-sm btn-secondary" id="qeCancelBtn">გაუქმება</button>
          <button type="button" class="btn btn-sm btn-primary" id="qeSaveBtn">💾 შენახვა</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    const close = () => overlay.remove();
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay) close(); });
    overlay.querySelector('#qeCancelBtn').addEventListener('click', close);
    overlay.querySelector('#qeSaveBtn').addEventListener('click', () => {
      state.program = { ...state.program, link: (overlay.querySelector('#qeWkLink').value || '').trim() };
      saveState();
      if (canEditSharedCong()) {
        lastLocalSharedSaveMs = Date.now();
        window.CloudSync.saveSharedCongregation({
          programData: state.program,
          weekTitle: state.program.weekTitle,
          progLink: state.program.link
        }).catch(() => {});
      }
      close();
      renderProgram();
      showToast('ბმული შენახულია ✓');
    });
    const inp = overlay.querySelector('#qeWkLink');
    if (inp) inp.focus();
  });

  // Quick inline pencil edit on main Life & Ministry view (admins only)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.mw-quick-edit-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const secHint = btn.dataset.qeSec || '';
    const lblText = (btn.dataset.qeLbl || '').trim();
    const mode = btn.dataset.qeMode || 'single';
    const normL = (s) => String(s || '').trim().replace(/:+$/, '').toLowerCase();
    const targetNorm = normL(lblText);

    const p = state.program || {};
    if (!p.sections) p.sections = {};
    let resolvedSec = secHint;
    if (secHint === 'top_or_tr') {
      const inTop = (p.sections.top || []).some(r => normL(r.label) === targetNorm);
      resolvedSec = inTop ? 'top' : 'treasures';
    }
    const list = Array.isArray(p.sections[resolvedSec]) ? p.sections[resolvedSec] : [];
    const matching = list.filter(r => normL(r.label) === targetNorm);
    if (matching.length === 0) return;

    const existingOverlay = document.getElementById('mwQuickEditOverlay');
    if (existingOverlay) existingOverlay.remove();

    const overlay = document.createElement('div');
    overlay.id = 'mwQuickEditOverlay';
    overlay.className = 'mw-quick-edit-backdrop';

    let fieldsHtml = '';
    if (mode === 'dual') {
      const c1 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class1') || matching[0];
      const c2 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class2') || matching[1] || null;
      const isHidden = Boolean(c1 && c1.hidden && (!c2 || c2.hidden));
      const curOrder = Number(c1 && c1.order) || 0;
      fieldsHtml = `
        <div style="display:flex;align-items:center;gap:8px;">
          <input id="qeTitle" type="text" placeholder="დავალების სათაური" value="${escapeHtml(lblText.replace(/:+$/, ''))}" style="flex:1;font-weight:700;">
          <select id="qeOrder" title="პოზიცია (1-მარცხ., 2-მარჯ., 3-ქვ.მარცხ., 4-ქვ.მარჯ.)" style="padding:6px;border-radius:8px;border:1.5px solid var(--border);background:var(--surface-alt);color:var(--text);font-weight:700;">
            <option value="0" ${curOrder === 0 ? 'selected' : ''}>ავტო</option>
            <option value="1" ${curOrder === 1 ? 'selected' : ''}>1</option>
            <option value="2" ${curOrder === 2 ? 'selected' : ''}>2</option>
            <option value="3" ${curOrder === 3 ? 'selected' : ''}>3</option>
            <option value="4" ${curOrder === 4 ? 'selected' : ''}>4</option>
            <option value="5" ${curOrder === 5 ? 'selected' : ''}>5</option>
            <option value="6" ${curOrder === 6 ? 'selected' : ''}>6</option>
          </select>
          <button type="button" class="btn btn-sm btn-secondary" id="qeMoveUp" title="ზემოთ აწევა" style="padding:6px 9px;">▲</button>
          <button type="button" class="btn btn-sm btn-secondary" id="qeMoveDown" title="ქვემოთ ჩამოწევა" style="padding:6px 9px;">▼</button>
        </div>
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.82rem;font-weight:700;cursor:pointer;">
          <input id="qeVisible" type="checkbox" ${isHidden ? '' : 'checked'} style="width:16px;height:16px;accent-color:#16a34a;">
          <span>ჩანს პროგრამაში (მხოლოდ ადმინისთვის)</span>
        </label>
        <div style="display:flex;align-items:center;gap:6px;font-size:0.78rem;font-weight:700;">
          <span>ბარათის ფერი:</span>
          <select id="qeCardColor" style="padding:4px 8px;border-radius:7px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);font-weight:700;">
            <option value="" ${!(c1 && c1.cardColor) ? 'selected' : ''}>ავტო</option>
            <option value="amber" ${c1 && c1.cardColor === 'amber' ? 'selected' : ''}>🟡 ქარვისფერი</option>
            <option value="blue" ${c1 && c1.cardColor === 'blue' ? 'selected' : ''}>🔵 ცისფერი</option>
            <option value="green" ${c1 && c1.cardColor === 'green' ? 'selected' : ''}>🟢 მწვანე</option>
            <option value="purple" ${c1 && c1.cardColor === 'purple' ? 'selected' : ''}>🟣 იასამნისფერი</option>
            <option value="rose" ${c1 && c1.cardColor === 'rose' ? 'selected' : ''}>🔴 ვარდისფერი</option>
            <option value="teal" ${c1 && c1.cardColor === 'teal' ? 'selected' : ''}>🩵 ფირუზისფერი</option>
          </select>
        </div>
        <div style="font-size:0.78rem;font-weight:700;">პირველი კლასი</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <input id="qeC1V" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c1 && c1.value) || '')}">
          <input id="qeC1P" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c1 && c1.partner) || '')}">
        </div>
        ${c2 ? `
          <div style="font-size:0.78rem;font-weight:700;color:#7030a0;margin-top:4px;">მეორე კლასი</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <input id="qeC2V" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c2 && c2.value) || '')}">
            <input id="qeC2P" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c2 && c2.partner) || '')}">
          </div>` : ''}`;
    } else if (mode === 'bible') {
      const c1 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class1') || matching[0];
      const c2 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class2') || matching[1] || null;
      fieldsHtml = `
        <div style="font-size:0.78rem;font-weight:700;">პირველი კლასი</div>
        <input id="qeC1V" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c1 && c1.value) || '')}">
        ${c2 ? `<div style="font-size:0.78rem;font-weight:700;color:#7030a0;margin-top:4px;">მეორე კლასი</div>
        <input id="qeC2V" type="text" placeholder="სახელი და გვარი" value="${escapeHtml((c2 && c2.value) || '')}">` : ''}`;
    } else if (mode === 'livingTopic') {
      const r0 = matching[0];
      fieldsHtml = `
        <div style="font-size:0.78rem;font-weight:700;">თემა / სათაური</div>
        <input id="qeV" type="text" placeholder="თემა / სათაური" value="${escapeHtml(r0.value || '')}">
        <div style="font-size:0.78rem;font-weight:700;margin-top:4px;">ჩამტარებელი</div>
        <input id="qeP" type="text" placeholder="ჩამტარებელი" value="${escapeHtml(r0.partner || '')}">
        <div style="font-size:0.78rem;font-weight:700;margin-top:4px;">🔗 JW ლინკი (სურვილისამებრ)</div>
        <input id="qeL" type="url" placeholder="https://www.jw.org/..." value="${escapeHtml(r0.link || '')}">`;
    } else {
      const r0 = matching[0];
      fieldsHtml = `<input id="qeV" type="text" placeholder="სახელი და გვარი" value="${escapeHtml(r0.value || '')}">`;
    }

    overlay.innerHTML = `
      <div class="mw-quick-edit-box">
        <h4>✏️ ${escapeHtml(lblText.replace(/:+$/, ''))}</h4>
        ${fieldsHtml}
        <div class="mw-quick-edit-actions">
          <button type="button" class="btn btn-sm btn-secondary" id="qeCancelBtn">გაუქმება</button>
          <button type="button" class="btn btn-sm btn-primary" id="qeSaveBtn">💾 შენახვა</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.addEventListener('click', (ev) => { if (ev.target === overlay) close(); });
    overlay.querySelector('#qeCancelBtn').addEventListener('click', close);
    const moveDualBlock = (dir) => {
      const firstIdx = list.indexOf(matching[0]);
      if (firstIdx < 0) return;
      const lastIdx = list.indexOf(matching[matching.length - 1]);
      const block = list.slice(firstIdx, lastIdx + 1);
      const before = list.slice(0, firstIdx);
      const after = list.slice(lastIdx + 1);
      if (dir < 0 && before.length > 0) {
        const prevLbl = normL(before[before.length - 1].label);
        let prevStart = before.length - 1;
        while (prevStart > 0 && normL(before[prevStart - 1].label) === prevLbl) prevStart--;
        const moved = before.splice(prevStart);
        p.sections[resolvedSec] = [...before, ...block, ...moved, ...after];
      } else if (dir > 0 && after.length > 0) {
        const nextLbl = normL(after[0].label);
        let nextEnd = 0;
        while (nextEnd + 1 < after.length && normL(after[nextEnd + 1].label) === nextLbl) nextEnd++;
        const moved = after.splice(0, nextEnd + 1);
        p.sections[resolvedSec] = [...before, ...moved, ...block, ...after];
      } else {
        return;
      }
      saveState();
      if (canEditSharedCong()) {
        lastLocalSharedSaveMs = Date.now();
        window.CloudSync.saveSharedCongregation({
          programData: state.program,
          weekTitle: state.program.weekTitle,
          progLink: state.program.link
        }).catch(() => {});
      }
      renderProgram();
      showToast('გადაადგილდა ✓');
    };
    const upBtn = overlay.querySelector('#qeMoveUp');
    const downBtn = overlay.querySelector('#qeMoveDown');
    if (upBtn) upBtn.addEventListener('click', () => moveDualBlock(-1));
    if (downBtn) downBtn.addEventListener('click', () => moveDualBlock(1));
    overlay.querySelector('#qeSaveBtn').addEventListener('click', () => {
      if (mode === 'dual') {
        const c1 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class1') || matching[0];
        const c2 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class2') || matching[1] || null;
        const newTitleEl = overlay.querySelector('#qeTitle');
        const visEl = overlay.querySelector('#qeVisible');
        const ordEl = overlay.querySelector('#qeOrder');
        const newTitle = newTitleEl ? newTitleEl.value.trim() : '';
        const newHidden = visEl ? !visEl.checked : false;
        const newOrder = ordEl ? (parseInt(ordEl.value, 10) || 0) : 0;
        const ccEl = overlay.querySelector('#qeCardColor');
        const newCardColor = ccEl ? ccEl.value : '';
        if (c1) {
          if (newTitle) c1.label = newTitle.endsWith(':') ? newTitle : `${newTitle}:`;
          c1.hidden = newHidden;
          c1.order = newOrder;
          c1.cardColor = newCardColor;
          c1.value = (overlay.querySelector('#qeC1V').value || '').trim();
          c1.partner = (overlay.querySelector('#qeC1P').value || '').trim();
        }
        if (c2 && overlay.querySelector('#qeC2V')) {
          if (newTitle) c2.label = newTitle.endsWith(':') ? newTitle : `${newTitle}:`;
          c2.hidden = newHidden;
          c2.order = newOrder;
          c2.cardColor = newCardColor;
          c2.value = (overlay.querySelector('#qeC2V').value || '').trim();
          c2.partner = (overlay.querySelector('#qeC2P').value || '').trim();
        }
      } else if (mode === 'bible') {
        const c1 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class1') || matching[0];
        const c2 = matching.find(r => (r.room || (r.purple ? 'class2' : '')) === 'class2') || matching[1] || null;
        if (c1) c1.value = (overlay.querySelector('#qeC1V').value || '').trim();
        if (c2 && overlay.querySelector('#qeC2V')) c2.value = (overlay.querySelector('#qeC2V').value || '').trim();
      } else if (mode === 'livingTopic') {
        const rawV = (overlay.querySelector('#qeV').value || '').trim();
        const rawL = overlay.querySelector('#qeL') ? (overlay.querySelector('#qeL').value || '').trim() : '';
        if (/^https?:\/\//i.test(rawV) && !rawL) {
          matching[0].link = rawV;
          matching[0].value = 'გახსენი JW Library-ში';
        } else {
          matching[0].value = rawV;
          if (overlay.querySelector('#qeL')) matching[0].link = rawL;
        }
        matching[0].partner = (overlay.querySelector('#qeP').value || '').trim();
      } else {
        matching[0].value = (overlay.querySelector('#qeV').value || '').trim();
      }
      saveState();
      if (canEditSharedCong()) {
        lastLocalSharedSaveMs = Date.now();
        window.CloudSync.saveSharedCongregation({
          programData: state.program,
          weekTitle: state.program.weekTitle,
          progLink: state.program.link
        }).catch(() => {});
      }
      close();
      renderProgram();
      showToast('შენახულია ✓');
    });
    const firstInput = overlay.querySelector('input');
    if (firstInput) firstInput.focus();
  });

  els.shareProgramBtn.addEventListener('click', async () => {
    const p = state.program || defaultState().program;
    const lines = ['📖 კრების პროგრამა'];
    if (p.weekTitle) lines.push(`📅 ${p.weekTitle}`);
    if (p.treasures) lines.push(`\n💎 საგანძური:\n${p.treasures}`);
    if (p.ministry) lines.push(`\n🗣️ მსახურება:\n${p.ministry}`);
    if (p.living) lines.push(`\n❤️ ქრისტიანული ცხოვრება:\n${p.living}`);
    if (p.publicTalk) lines.push(`\n🎙️ საჯარო მოხსენება:\n${p.publicTalk}`);
    if (p.watchtower) lines.push(`\n📘 საგუშაგო კოშკი:\n${p.watchtower}`);
    if (p.myAssignment) lines.push(`\n⭐ ჩემი დავალება:\n${p.myAssignment}`);

    if (lines.length <= 1) {
      showToast('ჯერ შეავსეთ პროგრამა');
      return;
    }
    const text = lines.join('\n');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'კრების პროგრამა', text });
      } catch (err) {
        if (err.name !== 'AbortError') copyToClipboard(text);
      }
    } else {
      copyToClipboard(text);
    }
  });

  const GEORGIAN_SUFFIX_LETTERS = [
    'ა', 'ბ', 'გ', 'დ', 'ე', 'ვ', 'ზ', 'თ', 'ი', 'კ',
    'ლ', 'მ', 'ნ', 'ო', 'პ', 'ჟ', 'რ', 'ს', 'ტ', 'უ'
  ];

  let letterCtx = { mapId: null, afterIdx: 0, baseNum: '' };

  function extractBaseNumber(numStr) {
    // Strip trailing single Georgian letter(s) so "16გ" -> "16"
    const stripped = String(numStr || '').trim().replace(/[ა-ჰ]+$/, '');
    return stripped || String(numStr || '').trim();
  }

  function openAddLetterModal(mapId, afterIdx, currentNum) {
    const found = findTerritoryObj(mapId);
    const m = found ? found.obj : null;
    const baseNum = extractBaseNumber(currentNum);
    letterCtx = { mapId, afterIdx, baseNum };

    els.addLetterTitle.textContent = `➕ № ${baseNum}-ის შემდეგ დამატება`;
    els.customLetterInput.value = baseNum;

    const existingNums = new Set((m && m.houses ? m.houses : []).map(h => h.num.trim()));
    const freeLetters = GEORGIAN_SUFFIX_LETTERS
      .filter(letter => !existingNums.has(`${baseNum}${letter}`))
      .slice(0, 10);

    els.letterPickerGrid.innerHTML = freeLetters.map(letter =>
      `<button type="button" class="letter-btn" data-letter="${letter}">${escapeHtml(baseNum + letter)}</button>`
    ).join('');

    els.letterPickerGrid.querySelectorAll('.letter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        insertSubHouse(`${letterCtx.baseNum}${btn.dataset.letter}`);
      });
    });

    els.addLetterModal.classList.remove('hidden');
  }

  async function insertSubHouse(newNum) {
    const found = findTerritoryObj(letterCtx.mapId);
    if (!found || !newNum.trim()) return;
    const m = found.obj;
    if (!Array.isArray(m.houses)) m.houses = [];
    m.houses.splice(letterCtx.afterIdx + 1, 0, {
      id: `${Date.now()}-${Math.random()}`,
      num: newNum.trim(),
      status: '',
      name: '',
      note: '',
      geo: ''
    });
    els.addLetterModal.classList.add('hidden');
    await persistTerritoryHouses(found);
    showToast(`დაემატა № ${newNum.trim()} 🏠`);
  }

  els.addLetterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    insertSubHouse(els.customLetterInput.value);
  });

  els.closeAddLetterBtn.addEventListener('click', () => els.addLetterModal.classList.add('hidden'));
  els.addLetterModal.addEventListener('click', (e) => {
    if (e.target === els.addLetterModal) els.addLetterModal.classList.add('hidden');
  });

  // Cloud Sync & Admin Panel
  let latestAdminReports = [];

  function updateCloudUI(user, isAdmin) {
    const configured = window.CloudSync && window.CloudSync.isConfigured();
    if (!configured) {
      els.cloudStatusText.textContent = 'Firebase ჯერ არ არის მიერთებული (firebase-config.js).';
      els.googleSignInBtn.disabled = true;
      els.googleSignInBtn.style.opacity = '0.55';
      els.adminOpenBtn.classList.add('hidden');
      els.submitToAdminBtn.classList.add('hidden');
      return;
    }

    if (user) {
      els.cloudStatusText.textContent = 'სინქრონიზაცია ჩართულია ✓';
      els.cloudSignedOutBox.classList.add('hidden');
      els.cloudSignedInBox.classList.remove('hidden');
      els.cloudUserEmail.textContent = user.email || user.displayName || 'დაკავშირებულია';
      els.submitToAdminBtn.classList.remove('hidden');
      const perms = (window.CloudSync && window.CloudSync.getAdminPerms) ? window.CloudSync.getAdminPerms() : {};
      const hasAnyAdmin = Boolean(window.CloudSync && (window.CloudSync.isSuperAdmin() || (isAdmin && Object.values(perms).some(Boolean))));
      els.adminOpenBtn.classList.toggle('hidden', !hasAnyAdmin);
      updateQuickEditButtonsVisibility();
      updateMyGroupBtnVisibility();
      initFieldGroupsFromCloud();
      startPresenceHeartbeat();
      if (window.CloudSync && window.CloudSync.isSuperAdmin && window.CloudSync.isSuperAdmin()) {
        startOnlinePresenceListener();
        loadAdminArchive();
      }
      if (!state.profile.name) {
        state.profile.name = user.displayName || (user.email ? user.email.split('@')[0] : 'მაუწყებელი');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        render();
      }
      if (els.welcomeModal && new URLSearchParams(window.location.search).get('preview') !== 'register') els.welcomeModal.classList.add('hidden');
    } else {
      if (fgUnsubscribe) {
        try { fgUnsubscribe(); } catch {}
        fgUnsubscribe = null;
      }
      stopPresenceHeartbeat();
      stopOnlinePresenceListener();
      els.cloudStatusText.textContent = 'ლოკალური რეჟიმი — შეგიძლიათ შეხვიდეთ Google-ით სინქრონიზაციისთვის.';
      els.cloudSignedOutBox.classList.remove('hidden');
      els.cloudSignedInBox.classList.add('hidden');
      els.submitToAdminBtn.classList.add('hidden');
      els.adminOpenBtn.classList.add('hidden');
      updateQuickEditButtonsVisibility();
      updateMyGroupBtnVisibility();
    }
  }

  function showApprovalGate(mode, userCong, inviteCong) {
    if (!els.approvalGateModal) return;
    const isWrongCong = mode === 'wrong_cong';
    if (els.approvalGateIcon) els.approvalGateIcon.textContent = isWrongCong ? '⛔' : '⏳';
    if (els.approvalGateTitle) {
      els.approvalGateTitle.textContent = isWrongCong ? 'სხვა კრების ანგარიში' : 'დადასტურების მოლოდინში';
    }
    if (els.approvalGateCong) {
      const label = isWrongCong
        ? `თქვენი კრება: ${userCong} • ბმული: ${inviteCong}`
        : (userCong ? `🏛️ კრება: ${userCong}` : '');
      if (label) {
        els.approvalGateCong.textContent = label;
        els.approvalGateCong.classList.remove('hidden');
      } else {
        els.approvalGateCong.classList.add('hidden');
      }
    }
    if (els.approvalGateText) {
      els.approvalGateText.textContent = isWrongCong
        ? `თქვენი ანგარიში დაკავშირებულია სხვა კრებასთან („${userCong}“). „${inviteCong}“-ის მოწვევის ბმულით შესვლა არ შეიძლება.`
        : 'თქვენი რეგისტრაცია მიღებულია. აპლიკაციაში შესასვლელად გთხოვთ დაელოდოთ ადმინის დადასტურებას.';
    }
    if (els.approvalRecheckBtn) {
      els.approvalRecheckBtn.classList.toggle('hidden', isWrongCong);
    }
    if (els.toggleClaimAdminBtn) {
      els.toggleClaimAdminBtn.classList.toggle('hidden', isWrongCong);
    }
    if (isWrongCong && els.claimCongAdminForm) {
      els.claimCongAdminForm.classList.add('hidden');
    }
    if (els.claimCongAdminError) {
      els.claimCongAdminError.textContent = '';
      els.claimCongAdminError.classList.add('hidden');
    }
    els.approvalGateModal.classList.remove('hidden');
  }

  function hideApprovalGate() {
    if (els.approvalGateModal) els.approvalGateModal.classList.add('hidden');
    if (els.claimCongAdminForm) els.claimCongAdminForm.classList.add('hidden');
  }

  if (els.approvalRecheckBtn) {
    els.approvalRecheckBtn.addEventListener('click', async () => {
      const u = window.CloudSync && window.CloudSync.getUser();
      if (u) await pullCloudData(u);
    });
  }
  if (els.toggleClaimAdminBtn && els.claimCongAdminForm) {
    els.toggleClaimAdminBtn.addEventListener('click', () => {
      const willShow = els.claimCongAdminForm.classList.contains('hidden');
      els.claimCongAdminForm.classList.toggle('hidden', !willShow);
      if (willShow && els.claimCongNumberInput) els.claimCongNumberInput.focus();
    });
  }
  if (els.claimCongAdminForm) {
    els.claimCongAdminForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!window.CloudSync) return;
      const num = (els.claimCongNumberInput && els.claimCongNumberInput.value || '').trim();
      const code = (els.claimCongCodeInput && els.claimCongCodeInput.value || '').trim();
      const errEl = els.claimCongAdminError;
      const showErr = (msg) => {
        if (!errEl) return;
        errEl.textContent = msg;
        errEl.classList.remove('hidden');
      };
      if (!num || !code) {
        showErr('გთხოვთ შეავსოთ კრების ნომერი და 1-ჯერადი კოდი');
        return;
      }
      if (errEl) {
        errEl.textContent = '';
        errEl.classList.add('hidden');
      }
      if (els.claimCongAdminSubmitBtn) els.claimCongAdminSubmitBtn.disabled = true;
      try {
        const res = await window.CloudSync.claimCongregationAdmin(num, code, state.profile && state.profile.name);
        if (els.claimCongNumberInput) els.claimCongNumberInput.value = '';
        if (els.claimCongCodeInput) els.claimCongCodeInput.value = '';
        hideApprovalGate();
        showToast(`კეთილი იყოს თქვენი მობრძანება! 🏛️ ${res.congName} — კრების მთავარი ადმინი 🛡️✓`);
      } catch (err) {
        showErr((err && err.message) || 'გააქტიურება ვერ მოხერხდა');
      } finally {
        if (els.claimCongAdminSubmitBtn) els.claimCongAdminSubmitBtn.disabled = false;
      }
    });
  }
  if (els.approvalSignOutBtn) {
    els.approvalSignOutBtn.addEventListener('click', async () => {
      hideApprovalGate();
      if (window.CloudSync) await window.CloudSync.signOut();
      stopRealtimeNotifications();
      showToast('გამოხვედით ანგარიშიდან');
    });
  }

  function clearSharedCongregationUI() {
    currentAnnouncementsList = [];
    currentEventsBannerId = '';
    hasActiveEventsBanner = false;
    state.dailyNote = '';
    state.lastAnnouncementText = '';
    state.lastAnnouncementImage = '';
    currentAnnAudio = '';
    currentAnnFile = null;
    state.serviceMeetings = [];
    const keepAssign = (state.program && state.program.myAssignment) || '';
    state.program = { ...defaultState().program, myAssignment: keepAssign };
    if (els.announcementBanner) els.announcementBanner.classList.add('hidden');
    if (els.announcementText) els.announcementText.textContent = '';
    if (els.announcementImage) {
      els.announcementImage.src = '';
      els.announcementImage.classList.add('hidden');
    }
    if (els.announcementAudioPlayer) {
      els.announcementAudioPlayer.pause();
      els.announcementAudioPlayer.removeAttribute('src');
      els.announcementAudioPlayer.classList.add('hidden');
    }
    if (els.announcementFileWrap) {
      els.announcementFileWrap.innerHTML = '';
      els.announcementFileWrap.classList.add('hidden');
    }
    if (els.announcementImgDeleteBtn) els.announcementImgDeleteBtn.classList.add('hidden');
    renderServiceMeetings();
    renderProgram();
  }

  async function pullCloudData(user) {
    if (!user || !window.CloudSync) return;
    try {
      const isAdmin = window.CloudSync.isAdmin();
      const isSuper = window.CloudSync.isSuperAdmin();
      const userData = await window.CloudSync.loadUserFromCloud(user.uid);

      if (userData && userData.blocked) {
        hideApprovalGate();
        showToast('თქვენი წვდომა შეჩერებულია ადმინის მიერ');
        await window.CloudSync.signOut();
        return;
      }

      const savedProfileName = String((userData && userData.profile && userData.profile.name) || state.profile.name || user.displayName || '').trim();
      const cloudProfilePhone = String((userData && userData.profile && userData.profile.phone) || '').trim();
      const localProfilePhone = String((state.profile && state.profile.phone) || getSavedPhone() || '').trim();
      const emailProfilePhone = extractPhoneFromEmail(user.email);
      const savedProfilePhone = cloudProfilePhone || localProfilePhone || emailProfilePhone;
      if (savedProfilePhone) {
        setSavedPhone(savedProfilePhone);
        if (!state.profile.phone) {
          state.profile.phone = savedProfilePhone;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        }
        if (userData && !cloudProfilePhone) {
          window.CloudSync.syncUserToCloud(state).catch(() => {});
        }
      }
      if (!isSuper && els.profileSetupModal && (!savedProfileName || !savedProfilePhone)) {
        if (els.setupFullNameInput) els.setupFullNameInput.value = savedProfileName;
        if (els.setupPhoneInput) els.setupPhoneInput.value = savedProfilePhone;
        els.profileSetupModal.classList.remove('hidden');
      } else if (els.profileSetupModal && savedProfileName && savedProfilePhone) {
        els.profileSetupModal.classList.add('hidden');
      }

      const inviteCong = getActiveInviteCong();
      const userCong = (userData && typeof userData.congregation === 'string') ? userData.congregation.trim() : '';

      // Cross-congregation lock for non-admin users
      if (!isAdmin && userCong && inviteCong && userCong.toLowerCase() !== inviteCong.toLowerCase()) {
        showApprovalGate('wrong_cong', userCong, inviteCong);
        return;
      }

      // First-time registration: attach congregation & mark approved: false
      if (!userData) {
        const assignedCong = inviteCong || (state.congName || '').trim();
        await window.CloudSync.syncUserToCloud(state, {
          congregation: assignedCong,
          isNewUser: !isAdmin
        });
        if (!isAdmin) {
          showApprovalGate('pending', assignedCong, inviteCong);
          return;
        }
      } else if (!isAdmin && !userCong && inviteCong) {
        await window.CloudSync.syncUserToCloud(state, { congregation: inviteCong });
      }

      // Mandatory admin approval gate for non-admins
      if (!isAdmin && (!userData || userData.approved !== true)) {
        showApprovalGate('pending', userCong || inviteCong, inviteCong);
        return;
      }

      hideApprovalGate();
      const effectiveCong = userCong || (!isAdmin ? inviteCong : '');
      const nextCongId = window.CloudSync.normalizeCongId(effectiveCong);
      const prevCongId = state.activeCongId || '';
      if (effectiveCong) {
        window.CloudSync.setActiveCongregation(effectiveCong);
        state.userCongregation = effectiveCong;
        state.congName = effectiveCong;
        updateWelcomeCongBadge();
      } else if (!isSuper) {
        window.CloudSync.setActiveCongregation('');
      }
      if (prevCongId && prevCongId !== nextCongId) {
        clearSharedCongregationUI();
        assignedTerritories = [];
        availableTerritories = [];
        chatDirectoryCache = [];
        chatGroupsCache = [];
        cachedAdminUsers = [];
      }
      state.activeCongId = nextCongId;

      let shared = await window.CloudSync.loadSharedCongregation();
      if (isSuper && !shared && effectiveCong) {
        await window.CloudSync.migrateLegacyDataToCongIds(effectiveCong).catch(() => {});
        shared = await window.CloudSync.loadSharedCongregation();
      } else if (isSuper && shared && !effectiveCong && shared.congName) {
        const mig = await window.CloudSync.migrateLegacyDataToCongIds(shared.congName).catch(() => null);
        if (mig && mig.migrated && mig.congName) {
          state.userCongregation = mig.congName;
          state.congName = mig.congName;
          state.activeCongId = mig.congId;
          shared = await window.CloudSync.loadSharedCongregation();
        }
      }

      if (userData) {
        if (userData.congregation && typeof userData.congregation === 'string' && userData.congregation.trim()) {
          state.userCongregation = userData.congregation.trim();
          updateWelcomeCongBadge();
        }
        if (userData.profile) {
          const keepPhone = String((state.profile && state.profile.phone) || getSavedPhone() || emailProfilePhone || '').trim();
          const keepName = String((state.profile && state.profile.name) || '').trim();
          state.profile = { ...state.profile, ...userData.profile };
          const mergedPhone = String((userData.profile.phone || '').trim() || keepPhone).trim();
          if (mergedPhone) {
            state.profile.phone = mergedPhone;
            setSavedPhone(mergedPhone);
          }
          if (!String(state.profile.name || '').trim() && keepName) {
            state.profile.name = keepName;
          }
        }
        if (userData.months) state.months = { ...userData.months, ...state.months };
        if (Array.isArray(userData.maps) && userData.maps.length > 0 && state.maps.length === 0) {
          state.maps = userData.maps.filter(m => !m.linkedTerrId);
        }
        if (Array.isArray(userData.notes) && userData.notes.length > 0 && state.notes.length === 0) {
          state.notes = userData.notes;
        }
        if (Array.isArray(userData.returnVisits) && userData.returnVisits.length > 0 && state.returnVisits.length === 0) {
          state.returnVisits = userData.returnVisits;
        }
        if (userData.schedule) state.schedule = { ...state.schedule, ...userData.schedule };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }

      if (shared) {
        if (typeof shared.congName === 'string' && shared.congName.trim()) {
          state.congName = shared.congName.trim();
          updateWelcomeCongBadge();
        }
        updateCloudUserCongBadge();
        state.dailyNote = typeof shared.dailyNote === 'string' ? shared.dailyNote : '';
        applyAnnouncementUI(shared);
        if (shared.programData && typeof shared.programData === 'object') {
          state.program = { ...defaultState().program, myAssignment: (state.program && state.program.myAssignment) || '', ...shared.programData };
        }
        if (shared.progLink) state.program.link = shared.progLink;
        if (shared.weekTitle) state.program.weekTitle = shared.weekTitle;
        if (typeof shared.bibleReading === 'string') state.program.bibleReading = shared.bibleReading;
        if (typeof shared.bibleReader === 'string') state.program.bibleReader = shared.bibleReader;
        state.serviceMeetings = Array.isArray(shared.serviceMeetings) ? shared.serviceMeetings : [];
        if (Array.isArray(shared.territoryCoordinators)) {
          state.territoryCoordinators = shared.territoryCoordinators.slice(0, 2);
          renderTerritoryCoordinators();
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } else {
        clearSharedCongregationUI();
        updateCloudUserCongBadge();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }

      await loadAssignedTerritories();
      await loadChatHub();
      initFieldGroupsFromCloud();
      startRealtimeNotifications();
      render();
    } catch {
      // Offline or rules fallback
    }
  }

  if (window.CloudSync) {
    window.CloudSync.init((user, isAdmin) => {
      updateCloudUI(user, isAdmin);
      if (user) pullCloudData(user);
    });
  }
  const _previewStep = new URLSearchParams(window.location.search).get('preview');
  if (_previewStep === 'register' && els.welcomeModal) {
    setTimeout(() => {
      els.welcomeModal.classList.remove('hidden');
      const hasCong = (getActiveInviteCong() || state.userCongregation || state.congName || '').trim();
      if (els.welcomeCongBadge && !hasCong) {
        els.welcomeCongBadge.textContent = '🏛️ თქვენ რეგისტრირდებით ჩუღურეთის კრების გვერდზე';
        els.welcomeCongBadge.classList.remove('hidden');
      }
    }, 300);
  } else if (_previewStep === 'profile' && els.profileSetupModal) {
    setTimeout(() => els.profileSetupModal.classList.remove('hidden'), 300);
  } else if (_previewStep === 'pending' && els.approvalGateModal) {
    setTimeout(() => showApprovalGate('pending', state.congName || 'ჩუღურეთის კრება', ''), 300);
  }

  async function handleGoogleSignIn() {
    try {
      await window.CloudSync.signInWithGoogle();
      showToast('შესვლა წარმატებულია ✓');
    } catch {
      showToast('Google-ით შესვლა ვერ მოხერხდა');
    }
  }

  if (els.profileSetupForm) {
    els.profileSetupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = els.setupFullNameInput ? els.setupFullNameInput.value.trim().slice(0, 120) : '';
      const phone = els.setupPhoneInput ? els.setupPhoneInput.value.trim().slice(0, 40) : '';
      if (!fullName || !phone) {
        showToast('გთხოვთ შეავსოთ სახელი, გვარი და ტელეფონის ნომერი');
        return;
      }
      state.profile.name = fullName;
      state.profile.phone = phone;
      setSavedPhone(phone);
      saveState();
      if (els.profileSetupModal) els.profileSetupModal.classList.add('hidden');
      render();
      try {
        if (window.CloudSync && window.CloudSync.getUser && window.CloudSync.getUser()) {
          await window.CloudSync.syncUserToCloud(state);
        }
        showToast('მონაცემები შენახულია ✓');
      } catch (err) {
        console.warn('profileSetup sync skipped:', err);
        showToast('მონაცემები შენახულია ლოკალურად ✓');
      }
    });
  }

  const wPhonePinForm = document.getElementById('welcomePhonePinForm');
  if (wPhonePinForm) {
    wPhonePinForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ph = (document.getElementById('welcomePhoneInput') || {}).value || '';
      const pin = (document.getElementById('welcomePinInput') || {}).value || '';
      try {
        const cleanPh = ph.trim().slice(0, 40);
        state.profile.phone = cleanPh;
        setSavedPhone(cleanPh);
        saveState();
        await window.CloudSync.signInWithPhoneAndPin(ph, pin);
        showToast('შესვლა წარმატებულია ✓');
      } catch (err) {
        showToast((err && err.message) || 'შესვლა ვერ მოხერხდა');
      }
    });
  }
  const wCodeForm = document.getElementById('welcomePersonalCodeForm');
  if (wCodeForm) {
    wCodeForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const ph = (document.getElementById('welcomePersonalCodePhoneInput') || {}).value || '';
      const code = (document.getElementById('welcomePersonalCodeInput') || {}).value || '';
      try {
        const cleanPh = ph.trim().slice(0, 40);
        state.profile.phone = cleanPh;
        setSavedPhone(cleanPh);
        saveState();
        await window.CloudSync.signInWithPersonalCode(code, ph);
        showToast('კოდით შესვლა წარმატებულია ✓');
      } catch (err) {
        showToast((err && err.message) || 'კოდით შესვლა ვერ მოხერხდა');
      }
    });
  }
  const wMagicForm = document.getElementById('welcomeMagicLinkForm');
  if (wMagicForm) {
    wMagicForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const em = (document.getElementById('welcomeMagicEmailInput') || {}).value || '';
      try {
        await window.CloudSync.sendMagicEmailLink(em);
        showToast('ბმული გაიგზავნა თქვენს Gmail-ზე ✉️✓');
      } catch (err) {
        showToast((err && err.message) || 'ბმულის გაგზავნა ვერ მოხერხდა');
      }
    });
  }

  els.googleSignInBtn.addEventListener('click', handleGoogleSignIn);
  if (els.welcomeGoogleSignInBtn) {
    els.welcomeGoogleSignInBtn.addEventListener('click', handleGoogleSignIn);
  }

  els.googleSignOutBtn.addEventListener('click', async () => {
    await window.CloudSync.signOut();
    clearSharedCongregationUI();
    state.userCongregation = '';
    state.congName = '';
    state.activeCongId = '';
    assignedTerritories = [];
    availableTerritories = [];
    chatDirectoryCache = [];
    chatGroupsCache = [];
    cachedAdminUsers = [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateWelcomeCongBadge();
    updateCloudUserCongBadge();
    stopRealtimeNotifications();
    showToast('გამოხვედით ანგარიშიდან');
  });

  els.syncNowBtn.addEventListener('click', async () => {
    const user = window.CloudSync.getUser();
    if (!user) return;
    try {
      await window.CloudSync.syncUserToCloud(state);
      await pullCloudData(user);
      showToast('სინქრონიზაცია დასრულდა ✓');
    } catch {
      showToast('სინქრონიზაცია ვერ მოხერხდა');
    }
  });

  els.submitToAdminBtn.addEventListener('click', async () => {
    const key = monthKey();
    const mData = getMonthData(key);
    const { fieldMins, creditMins, totalMins } = getMonthMinutesByType(key);
    try {
      await window.CloudSync.submitReportToCloud({
        monthKey: key,
        name: state.profile.name || 'უსახელო',
        role: state.profile.role || 'publisher',
        fieldMinutes: fieldMins,
        creditMinutes: creditMins,
        studies: mData.studies || 0,
        participated: totalMins > 0 || Boolean(mData.participated),
        comment: mData.comment || ''
      });
      mData.sent = true;
      saveState();
      renderReport();
      showToast('ანგარიში გაიგზავნა ადმინთან ✓');
    } catch {
      showToast('გაგზავნა ვერ მოხერხდა');
    }
  });

  // Admin Modal Tabs & Actions (with Role-Based Permissions)
  const ADMIN_TAB_PERM_MAP = {
    'admin-tab-shared': 'congregation',
    'admin-tab-territories': 'territories',
    'admin-tab-reports': 'reports',
    'admin-tab-users': 'users',
    'admin-tab-cong-keys': '__super__'
  };

  function applyAdminPermVisibility() {
    if (!window.CloudSync) return;
    const isSuper = window.CloudSync.isSuperAdmin();
    const perms = window.CloudSync.getAdminPerms();
    if (els.adminTabsBar) {
      els.adminTabsBar.classList.toggle('admin-tabs-5', isSuper);
      els.adminTabsBar.classList.toggle('admin-tabs-4', !isSuper);
    }
    if (els.adminCongMenuBar) {
      els.adminCongMenuBar.classList.toggle('hidden', !(isSuper || perms.congregation || perms.announcements || perms.lifeMinistry || perms.publicTalks));
    }
    if (els.adminTopCongInput) {
      els.adminTopCongInput.readOnly = !isSuper;
      els.adminTopCongInput.style.opacity = isSuper ? '' : '0.75';
      els.adminTopCongInput.style.cursor = isSuper ? '' : 'not-allowed';
    }
    if (els.adminTopCongSaveBtn) els.adminTopCongSaveBtn.classList.toggle('hidden', !isSuper);
    if (els.adminFullBackupBtn) els.adminFullBackupBtn.classList.toggle('hidden', !isSuper);
    if (els.adminCongNameInput) {
      els.adminCongNameInput.readOnly = !isSuper;
      els.adminCongNameInput.style.opacity = isSuper ? '' : '0.75';
      els.adminCongNameInput.style.cursor = isSuper ? '' : 'not-allowed';
    }
    const canSeeAnn = Boolean(isSuper || perms.congregation || perms.announcements);
    const canSeeProg = Boolean(isSuper || perms.congregation || perms.lifeMinistry || perms.publicTalks);
    const annWrap = document.getElementById('adminSharedAnnouncementsWrap');
    const progWrap = document.getElementById('adminSharedProgramWrap');
    const meetWrap = document.getElementById('adminSharedMeetingsWrap');
    if (annWrap) annWrap.classList.toggle('hidden', !canSeeAnn);
    if (meetWrap) meetWrap.classList.toggle('hidden', !canSeeAnn);
    if (progWrap) progWrap.classList.toggle('hidden', !canSeeProg);
    if (els.adminOpenProgramBtn) els.adminOpenProgramBtn.classList.toggle('hidden', !canSeeProg);
    let firstAllowedTabBtn = null;
    let activeStillAllowed = false;
    document.querySelectorAll('.admin-tab').forEach(btn => {
      const tabId = btn.dataset.adminTab;
      const neededPerm = ADMIN_TAB_PERM_MAP[tabId];
      const allowed = isSuper || (
        tabId === 'admin-tab-shared'
          ? Boolean(perms.congregation || perms.announcements || perms.lifeMinistry || perms.publicTalks)
          : tabId === 'admin-tab-reports'
            ? Boolean(perms.reports || perms.allGroups)
            : (neededPerm && neededPerm !== '__super__' && Boolean(perms[neededPerm]))
      );
      btn.classList.toggle('hidden', !allowed);
      const panelEl = document.getElementById(tabId);
      if (!allowed && panelEl) {
        panelEl.classList.remove('active');
        btn.classList.remove('active');
      } else if (allowed) {
        if (!firstAllowedTabBtn) firstAllowedTabBtn = btn;
        if (btn.classList.contains('active')) activeStillAllowed = true;
      }
    });
    if (!activeStillAllowed && firstAllowedTabBtn) {
      document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      firstAllowedTabBtn.classList.add('active');
      const p = document.getElementById(firstAllowedTabBtn.dataset.adminTab);
      if (p) p.classList.add('active');
    }
  }

  document.querySelectorAll('.admin-tab').forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const tabId = tabBtn.dataset.adminTab;
      const neededPerm = ADMIN_TAB_PERM_MAP[tabId];
      const allowed = tabId === 'admin-tab-shared'
        ? canEditSharedCong()
        : tabId === 'admin-tab-reports'
          ? Boolean(window.CloudSync && (window.CloudSync.hasAdminPerm('reports') || window.CloudSync.hasAdminPerm('allGroups')))
          : (!neededPerm || (window.CloudSync && window.CloudSync.hasAdminPerm(neededPerm)));
      if (!allowed) {
        showToast('ამ განყოფილებაზე წვდომა არ გაქვთ');
        return;
      }
      document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
      tabBtn.classList.add('active');
      document.getElementById(tabBtn.dataset.adminTab).classList.add('active');
    });
  });

  function updateCloudUserCongBadge() {
    if (!els.cloudUserCongBadge || !window.CloudSync) return;
    const u = window.CloudSync.getUser();
    const isSuper = window.CloudSync.isSuperAdmin();
    const isAdmin = window.CloudSync.isAdmin();
    const cong = ((state && state.userCongregation) || (state && state.congName) || getActiveInviteCong() || '').trim();
    const rolePrefix = isSuper ? '👑 მთავარი ადმინი' : (isAdmin ? '🛡️ ადმინი' : '');
    if (u && cong) {
      els.cloudUserCongBadge.textContent = rolePrefix ? `${rolePrefix} — 🏛️ ${cong}` : `🏛️ კრება: ${cong}`;
      els.cloudUserCongBadge.classList.remove('hidden');
    } else if (u && rolePrefix) {
      els.cloudUserCongBadge.textContent = `${rolePrefix} — კრება არ არის არჩეული`;
      els.cloudUserCongBadge.classList.remove('hidden');
    } else {
      els.cloudUserCongBadge.classList.add('hidden');
    }
  }

  // Font size switcher (A- / A+) for comfortable reading
  const FONT_SCALE_KEY = 'msx_font_scale_pct';
  let fontScalePct = parseInt(localStorage.getItem(FONT_SCALE_KEY) || '100', 10);
  if (!Number.isFinite(fontScalePct) || fontScalePct < 85 || fontScalePct > 140) fontScalePct = 100;
  function applyFontScale() {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.setProperty('--font-scale', (fontScalePct / 100).toFixed(2));
    if (els.fontScaleLabel) els.fontScaleLabel.textContent = `${fontScalePct}%`;
    if (els.headerFontScaleLabel) els.headerFontScaleLabel.textContent = `${fontScalePct}%`;
    try { localStorage.setItem(FONT_SCALE_KEY, String(fontScalePct)); } catch {}
  }
  applyFontScale();
  function stepFontScale(delta) {
    fontScalePct = Math.max(85, Math.min(140, fontScalePct + delta));
    applyFontScale();
    showToast(`ტექსტის ზომა: ${fontScalePct}%`);
  }
  if (els.fontScaleDecBtn) els.fontScaleDecBtn.addEventListener('click', () => stepFontScale(-10));
  if (els.fontScaleIncBtn) els.fontScaleIncBtn.addEventListener('click', () => stepFontScale(10));
  if (els.headerFontDecBtn) els.headerFontDecBtn.addEventListener('click', () => stepFontScale(-10));
  if (els.headerFontIncBtn) els.headerFontIncBtn.addEventListener('click', () => stepFontScale(10));

  // Super Admin 1-click full congregation JSON backup
  if (els.adminFullBackupBtn) {
    els.adminFullBackupBtn.addEventListener('click', () => {
      if (!window.CloudSync || !window.CloudSync.isSuperAdmin()) return;
      const backup = {
        exportedAt: new Date().toISOString(),
        congName: state.congName || '',
        users: cachedAdminUsers || [],
        territories: adminTerritoriesCache || [],
        fieldGroups: fieldGroups || [],
        reports: latestAdminReports || []
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chemi-msaxureba-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('სრული Backup ჩამოიტვირთა 📦✓');
    });
  }

  els.adminOpenBtn.addEventListener('click', async () => {
    const perms = window.CloudSync.getAdminPerms();
    const isSuper = window.CloudSync.isSuperAdmin();
    if (!isSuper && !Object.values(perms).some(Boolean)) {
      showToast('თქვენ ჯერ არ გაქვთ მინიჭებული ადმინის უფლება');
      return;
    }
    applyAdminPermVisibility();
    els.adminReportsMonthLbl.textContent = `${MONTHS_KA[currentMonth]} ${currentYear}`;
    els.adminModal.classList.remove('hidden');
    try {
      if (isSuper || perms.congregation || perms.announcements || perms.lifeMinistry || perms.publicTalks) {
        const shared = await window.CloudSync.loadSharedCongregation();
        if (shared) {
          const curCong = (shared.congName || state.userCongregation || state.congName || '').trim();
          if (els.adminTopCongInput) els.adminTopCongInput.value = curCong;
          if (els.adminCongNameInput) els.adminCongNameInput.value = curCong;
          if (curCong) state.congName = curCong;
          updateAdminCongInvitePreview();
          els.adminAnnouncementInput.value = shared.announcement || '';
          setAdminAnnouncementImgUI(shared.announcementImage || '');
          els.adminProgLinkInput.value = shared.progLink || '';
          els.adminWeekTitleInput.value = shared.weekTitle || '';
          if (els.adminBibleReadingInput) els.adminBibleReadingInput.value = shared.bibleReading || '';
          if (els.adminBibleReaderInput) els.adminBibleReaderInput.value = shared.bibleReader || '';
          if (Array.isArray(shared.serviceMeetings)) {
            state.serviceMeetings = shared.serviceMeetings;
          }
          if (Array.isArray(shared.territoryCoordinators)) {
            state.territoryCoordinators = shared.territoryCoordinators.slice(0, 2);
          }
          renderTerritoryCoordinators();
        } else {
          const curCong = (window.CloudSync.getActiveCongregation() || state.userCongregation || state.congName || '').trim();
          if (els.adminTopCongInput) els.adminTopCongInput.value = curCong;
          if (els.adminCongNameInput) els.adminCongNameInput.value = curCong;
          updateAdminCongInvitePreview();
          els.adminAnnouncementInput.value = '';
          setAdminAnnouncementImgUI('');
          els.adminProgLinkInput.value = '';
          els.adminWeekTitleInput.value = '';
          if (els.adminBibleReadingInput) els.adminBibleReadingInput.value = '';
          if (els.adminBibleReaderInput) els.adminBibleReaderInput.value = '';
          state.serviceMeetings = [];
        }
        renderAdminMeetings();
      }
      if (isSuper || perms.users) {
        await loadAdminUsers();
      }
      if (isSuper) {
        if (els.keyClaimCodeInput && !els.keyClaimCodeInput.value.trim()) {
          els.keyClaimCodeInput.value = window.CloudSync.generateClaimCode();
        }
        await loadAdminCongKeys();
      }
      if (isSuper || perms.territories) {
        await loadAdminTerritories();
        if (!isSuper && !perms.users && els.adminTerrAssignSelect) {
          try {
            const dirUsers = await window.CloudSync.fetchDirectory();
            const opts = ['<option value="">— ჯერ თავისუფალი იყოს —</option>'];
            for (const u of dirUsers) {
              if (u.blocked) continue;
              const uName = u.name || u.email || u.uid;
              opts.push(`<option value="${escapeHtml(u.uid)}" data-name="${escapeHtml(uName)}">${escapeHtml(uName)}</option>`);
            }
            els.adminTerrAssignSelect.innerHTML = opts.join('');
          } catch {}
        }
      }
      if (isSuper || perms.reports) {
        await loadAdminReports();
      }
    } catch {}
  });

  els.closeAdminModalBtn.addEventListener('click', () => els.adminModal.classList.add('hidden'));
  els.adminModal.addEventListener('click', (e) => {
    if (e.target === els.adminModal) els.adminModal.classList.add('hidden');
  });

  let adminPendingAnnouncementImg = '';

  function setAdminAnnouncementImgUI(dataUrl) {
    adminPendingAnnouncementImg = dataUrl || '';
    if (!els.adminAnnouncementImgPreview || !els.adminAnnouncementImgClearBtn) return;
    if (adminPendingAnnouncementImg) {
      els.adminAnnouncementImgPreview.src = adminPendingAnnouncementImg;
      els.adminAnnouncementImgPreview.classList.remove('hidden');
      els.adminAnnouncementImgClearBtn.classList.remove('hidden');
    } else {
      els.adminAnnouncementImgPreview.src = '';
      els.adminAnnouncementImgPreview.classList.add('hidden');
      els.adminAnnouncementImgClearBtn.classList.add('hidden');
    }
  }

  if (els.adminAnnouncementImgInput) {
    els.adminAnnouncementImgInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const compressed = await compressMapImage(file);
        setAdminAnnouncementImgUI(compressed);
        showToast('ფოტო მზადაა ✓');
      } catch {
        showToast('ფოტოს ჩატვირთვა ვერ მოხერხდა');
      }
      e.target.value = '';
    });
  }

  if (els.adminAnnouncementImgClearBtn) {
    els.adminAnnouncementImgClearBtn.addEventListener('click', () => {
      setAdminAnnouncementImgUI('');
    });
  }

  if (els.announcementImgDeleteBtn) {
    els.announcementImgDeleteBtn.addEventListener('click', async () => {
      lastLocalSharedSaveMs = Date.now();
      try {
        await window.CloudSync.saveSharedCongregation({ announcementImage: '' });
        setAdminAnnouncementImgUI('');
        els.announcementImage.src = '';
        els.announcementImage.classList.add('hidden');
        els.announcementImgDeleteBtn.classList.add('hidden');
        if (!els.announcementText.textContent.trim()) {
          hasActiveEventsBanner = false;
          els.announcementBanner.classList.add('hidden');
        }
        showToast('განცხადების ფოტო წაიშალა 🗑️');
      } catch {
        showToast('წაშლა ვერ მოხერხდა');
      }
    });
  }

  if (els.announcementImage) {
    els.announcementImage.addEventListener('click', () => {
      if (!els.announcementImage.src) return;
      openImageViewer('📢 კრების განცხადება', [els.announcementImage.src], 0);
    });
  }

  function updateAdminCongInvitePreview() {
    if (!els.adminCongInviteWrap || !els.adminCongInviteUrl) return;
    const typed = ((els.adminTopCongInput && els.adminTopCongInput.value) || state.congName || '').trim();
    if (!typed) {
      els.adminCongInviteWrap.classList.add('hidden');
      return;
    }
    const baseUrl = 'https://chemi-msaxureba.web.app/';
    const url = `${baseUrl}?cong=${encodeURIComponent(typed)}&v=224`;
    els.adminCongInviteUrl.value = url;
    if (els.adminCongWaLinkBtn) {
      const shareText = `გახსენი და დააყენე აპლიკაცია „ჩემი მსახურება“ (${typed}):`;
      els.adminCongWaLinkBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + url)}`;
    }
    if (els.adminCongInviteLabel) {
      els.adminCongInviteLabel.textContent = `🔗 მოწვევის ბმული (${typed}):`;
    }
    els.adminCongInviteWrap.classList.remove('hidden');
  }

  if (els.adminTopCongInput) {
    els.adminTopCongInput.addEventListener('input', updateAdminCongInvitePreview);
  }
  if (els.adminCongCopyLinkBtn && els.adminCongInviteUrl) {
    els.adminCongCopyLinkBtn.addEventListener('click', async () => {
      const url = els.adminCongInviteUrl.value;
      if (!url) return;
      try {
        await navigator.clipboard.writeText(url);
        showToast('კრების მოწვევის ბმული დაკოპირდა 📋');
      } catch {
        els.adminCongInviteUrl.select();
        document.execCommand('copy');
        showToast('კრების მოწვევის ბმული დაკოპირდა 📋');
      }
    });
  }
  if (els.adminCongShareLinkBtn) {
    els.adminCongShareLinkBtn.addEventListener('click', () => {
      const typed = ((els.adminTopCongInput && els.adminTopCongInput.value) || state.congName || '').trim();
      shareAppWithNativePicker(typed);
    });
  }

  if (els.adminTopCongSaveBtn && els.adminTopCongInput) {
    els.adminTopCongSaveBtn.addEventListener('click', async () => {
      if (!window.CloudSync || !window.CloudSync.isSuperAdmin()) {
        showToast('კრების შეცვლა მხოლოდ მთავარი ადმინისთვისაა');
        return;
      }
      const newCong = els.adminTopCongInput.value.trim();
      if (!newCong) {
        showToast('გთხოვთ ჩაწეროთ კრების დასახელება');
        return;
      }
      try {
        const u = window.CloudSync && window.CloudSync.getUser();
        await window.CloudSync.migrateLegacyDataToCongIds(newCong).catch(() => {});
        window.CloudSync.setActiveCongregation(newCong);
        state.congName = newCong;
        state.userCongregation = newCong;
        state.activeCongId = window.CloudSync.normalizeCongId(newCong);
        if (els.adminCongNameInput) els.adminCongNameInput.value = newCong;
        saveState();
        updateWelcomeCongBadge();
        updateCloudUserCongBadge();
        updateAdminCongInvitePreview();
        await window.CloudSync.saveSharedCongregation({ congName: newCong }, newCong);
        if (u && window.CloudSync.setUserCongregation) {
          await window.CloudSync.setUserCongregation(u.uid, newCong);
        }
        await pullCloudData(u);
        await loadAdminUsers();
        await loadAdminTerritories();
        await loadAdminReports();
        showToast(`კრება შენახულია: 🏛️ ${newCong} ✓`);
      } catch {
        showToast('კრების შენახვა ვერ მოხერხდა');
      }
    });
  }

  els.adminSharedForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    lastLocalSharedSaveMs = Date.now();
    try {
      const isSuper = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin());
      const newCongName = isSuper && els.adminCongNameInput
        ? els.adminCongNameInput.value.trim()
        : (window.CloudSync.getActiveCongregation() || state.userCongregation || state.congName || '');
      if (isSuper && newCongName) {
        window.CloudSync.setActiveCongregation(newCongName);
        state.congName = newCongName;
        state.userCongregation = newCongName;
        state.activeCongId = window.CloudSync.normalizeCongId(newCongName);
        if (els.adminTopCongInput) els.adminTopCongInput.value = newCongName;
        updateWelcomeCongBadge();
        updateCloudUserCongBadge();
        updateAdminCongInvitePreview();
        const u = window.CloudSync && window.CloudSync.getUser();
        if (u && window.CloudSync.setUserCongregation) {
          window.CloudSync.setUserCongregation(u.uid, newCongName).catch(() => {});
        }
      }
      const newAnnText = els.adminAnnouncementInput.value.trim();
      const savePayload = {
        congName: newCongName,
        progLink: els.adminProgLinkInput.value.trim(),
        weekTitle: els.adminWeekTitleInput.value.trim(),
        bibleReading: els.adminBibleReadingInput ? els.adminBibleReadingInput.value.trim() : '',
        bibleReader: els.adminBibleReaderInput ? els.adminBibleReaderInput.value.trim() : ''
      };
      const annChanged = newAnnText !== (state.lastAnnouncementText || '') || adminPendingAnnouncementImg !== (state.lastAnnouncementImage || '');
      if (annChanged) {
        let nextAnns = Array.isArray(currentAnnouncementsList) ? [...currentAnnouncementsList] : [];
        if (!newAnnText && !adminPendingAnnouncementImg && nextAnns.length <= 1) {
          nextAnns = [];
        } else if (nextAnns.length > 0) {
          nextAnns[0] = { ...nextAnns[0], text: newAnnText, image: adminPendingAnnouncementImg };
        } else if (newAnnText || adminPendingAnnouncementImg) {
          nextAnns = [{
            id: 'ann-' + Date.now(),
            text: newAnnText,
            image: adminPendingAnnouncementImg,
            audio: '',
            file: null,
            createdAt: Date.now(),
            expiresAt: ''
          }];
        }
        Object.assign(savePayload, buildAnnouncementsCloudPayload(nextAnns));
      }
      await window.CloudSync.saveSharedCongregation(savePayload);
      await pullCloudData(window.CloudSync.getUser());
      renderProgram();
      showToast('გამოქვეყნდა ყველასთვის 📢');
    } catch (err) {
      console.error('saveTerritory failed:', err);
      showToast('შენახვა ვერ მოხერხდა' + (err && err.code ? ` (${err.code})` : ''));
    }
  });

  function renderServiceMeetings() {
    const list = Array.isArray(state.serviceMeetings) ? state.serviceMeetings : [];
    if (!els.serviceMeetingsCard || !els.serviceMeetingsList) return;
    if (list.length === 0) {
      els.serviceMeetingsCard.classList.add('hidden');
      return;
    }
    els.serviceMeetingsCard.classList.remove('hidden');
    els.serviceMeetingsList.innerHTML = list.map(m => {
      const mapHref = m.mapLink
        ? (m.mapLink.startsWith('http') ? m.mapLink : `https://maps.google.com/?q=${encodeURIComponent(m.mapLink)}`)
        : `https://maps.google.com/?q=${encodeURIComponent(m.place || '')}`;
      return `
        <div class="meeting-row">
          <div class="meeting-row-info">
            <div class="meeting-row-title">${escapeHtml(m.day)} • ${escapeHtml(m.time)}</div>
            <div class="meeting-row-sub">${escapeHtml(m.place)}</div>
          </div>
          <a class="btn btn-sm btn-secondary" href="${escapeHtml(mapHref)}" target="_blank" rel="noopener">🗺️ რუკა</a>
        </div>`;
    }).join('');
  }

  function renderAdminMeetings() {
    if (!els.adminMeetingsList) return;
    const list = Array.isArray(state.serviceMeetings) ? state.serviceMeetings : [];
    if (list.length === 0) {
      els.adminMeetingsList.innerHTML = '<p class="muted-small">შეხვედრები ჯერ არ არის დამატებული.</p>';
      return;
    }
    els.adminMeetingsList.innerHTML = list.map(m => `
      <div class="admin-row">
        <div>
          <div class="admin-row-title">${escapeHtml(m.day)} • ${escapeHtml(m.time)}</div>
          <div class="admin-row-sub">${escapeHtml(m.place)}</div>
        </div>
        <button class="btn btn-sm btn-danger" type="button" data-del-meeting="${escapeHtml(m.id)}">🗑️</button>
      </div>
    `).join('');

    els.adminMeetingsList.querySelectorAll('[data-del-meeting]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const next = (state.serviceMeetings || []).filter(x => x.id !== btn.dataset.delMeeting);
        try {
          await window.CloudSync.saveSharedCongregation({ serviceMeetings: next });
          state.serviceMeetings = next;
          saveState();
          renderAdminMeetings();
          renderServiceMeetings();
          showToast('შეხვედრა წაიშალა');
        } catch {
          showToast('წაშლა ვერ მოხერხდა');
        }
      });
    });
  }

  if (els.adminMeetingForm) {
    els.adminMeetingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const item = {
        id: 'm_' + Date.now(),
        day: els.adminMeetingDay.value,
        time: els.adminMeetingTime.value || '10:30',
        place: els.adminMeetingPlace.value.trim(),
        mapLink: els.adminMeetingMapLink.value.trim()
      };
      if (!item.place) return;
      const next = [...(state.serviceMeetings || []), item];
      try {
        await window.CloudSync.saveSharedCongregation({ serviceMeetings: next });
        state.serviceMeetings = next;
        saveState();
        els.adminMeetingPlace.value = '';
        els.adminMeetingMapLink.value = '';
        renderAdminMeetings();
        renderServiceMeetings();
        showToast('შეხვედრა გამოქვეყნდა ✓');
      } catch {
        showToast('დამატება ვერ მოხერხდა');
      }
    });
  }

  async function loadAdminReports() {
    renderAdminFieldGroupsSummary();
    const key = monthKey();
    els.adminReportsMonthLbl.textContent = `${MONTHS_KA[currentMonth]} ${currentYear}`;
    latestAdminReports = await window.CloudSync.fetchMonthReports(key);
    const myCongId = (window.CloudSync && window.CloudSync.getActiveCongId) ? window.CloudSync.getActiveCongId() : '';
    const activeUsers = (cachedAdminUsers.length > 0 ? cachedAdminUsers : await window.CloudSync.fetchAllUsers())
      .filter(u => !u.blocked && (!myCongId || (u.congId || window.CloudSync.normalizeCongId(u.congregation)) === myCongId));
    const submittedUids = new Set(latestAdminReports.map(r => r.uid));
    const missingUsers = activeUsers.filter(u => !submittedUids.has(u.uid));

    let sumField = 0;
    let sumCredit = 0;
    let sumStudies = 0;
    for (const r of latestAdminReports) {
      sumField += Number(r.fieldMinutes) || 0;
      sumCredit += Number(r.creditMinutes) || 0;
      sumStudies += Number(r.studies) || 0;
    }

    els.adminReportsSummary.textContent =
      `ჩაბარებული: ${latestAdminReports.length}/${activeUsers.length || latestAdminReports.length} • დარჩა: ${missingUsers.length} • საათი: ${Math.floor(sumField / 60)} სთ • შესწავლა: ${sumStudies}`;

    if (latestAdminReports.length === 0) {
      els.adminReportsList.innerHTML = '<p class="muted-small">ამ თვეში ანგარიში ჯერ არ შემოსულა.</p>';
    } else {
      els.adminReportsList.innerHTML = latestAdminReports.map(r => `
        <div class="admin-row">
          <div>
            <div class="admin-row-title">${escapeHtml(r.name || r.email || 'უცნობი')}</div>
            <div class="admin-row-sub">${ROLE_LABELS[r.role] || 'მაუწყებელი'} • საათი: ${formatMinutes(r.fieldMinutes || 0)}${r.creditMinutes ? ` • კრ: ${formatMinutes(r.creditMinutes)}` : ''} • შესწ: ${r.studies || 0}</div>
          </div>
          <span class="state-badge running">✓</span>
        </div>
      `).join('');
    }

    if (els.adminMissingReportsWrap) {
      if (missingUsers.length === 0) {
        els.adminMissingReportsWrap.classList.add('hidden');
      } else {
        els.adminMissingReportsWrap.classList.remove('hidden');
        els.adminMissingReportsTitle.textContent = `⏳ ჯერ არ ჩაუბარებიათ (${missingUsers.length})`;
        els.adminMissingReportsList.innerHTML = missingUsers.map(u => {
          const uName = (u.profile && u.profile.name) || u.email || u.uid;
          return `
            <div class="admin-row">
              <div>
                <div class="admin-row-title">${escapeHtml(uName)}</div>
                <div class="admin-row-sub">${escapeHtml(u.email || '')}</div>
              </div>
              <button class="btn btn-sm btn-secondary" type="button" data-remind-name="${escapeHtml(uName)}">📋 შეხსენება</button>
            </div>`;
        }).join('');

        els.adminMissingReportsList.querySelectorAll('[data-remind-name]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const msg = `გამარჯობა, ${btn.dataset.remindName}! შეგახსენებთ ${MONTHS_KA[currentMonth]} თვის მსახურების ანგარიშის ჩაბარებას 🙏`;
            try {
              await navigator.clipboard.writeText(msg);
              showToast('შეხსენება დაკოპირდა 📋');
            } catch {
              showToast(msg);
            }
          });
        });
      }
    }
  }

  els.adminRefreshReportsBtn.addEventListener('click', loadAdminReports);

  els.adminExportCsvBtn.addEventListener('click', () => {
    if (latestAdminReports.length === 0) {
      showToast('ანგარიშები არ არის');
      return;
    }
    const header = 'Name,Role,FieldHours,CreditHours,Studies,Participated,Comment\n';
    const rows = latestAdminReports.map(r => {
      const fh = ((r.fieldMinutes || 0) / 60).toFixed(2);
      const ch = ((r.creditMinutes || 0) / 60).toFixed(2);
      const esc = s => `"${String(s || '').replace(/"/g, '""')}"`;
      return [esc(r.name), esc(ROLE_LABELS[r.role] || r.role), fh, ch, r.studies || 0, r.participated ? 'Yes' : 'No', esc(r.comment)].join(',');
    }).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports-${monthKey()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  });

  let cachedAdminUsers = [];
  let adminUserFilter = 'all';
  let adminUserCongFilterVal = '';

  function refreshAdminCongLists() {
    const congSet = new Set();
    if (state.congName && state.congName.trim()) congSet.add(state.congName.trim());
    if (state.userCongregation && state.userCongregation.trim()) congSet.add(state.userCongregation.trim());
    for (const u of (cachedAdminUsers || [])) {
      const c = (u.congregation || '').trim();
      if (c) congSet.add(c);
    }
    const congList = Array.from(congSet).sort((a, b) => a.localeCompare(b, 'ka'));
    if (els.adminCongDatalist) {
      els.adminCongDatalist.innerHTML = congList.map(c => `<option value="${escapeHtml(c)}"></option>`).join('');
    }
    if (els.adminUserCongFilterWrap && els.adminUserCongFilter) {
      const showFilter = congList.length >= 1;
      els.adminUserCongFilterWrap.classList.toggle('hidden', !showFilter);
      if (showFilter) {
        const opts = ['<option value="">🏛️ ყველა კრება</option>'];
        for (const c of congList) {
          opts.push(`<option value="${escapeHtml(c)}" ${c === adminUserCongFilterVal ? 'selected' : ''}>🏛️ ${escapeHtml(c)}</option>`);
        }
        opts.push(`<option value="__none__" ${adminUserCongFilterVal === '__none__' ? 'selected' : ''}>— კრების გარეშე</option>`);
        els.adminUserCongFilter.innerHTML = opts.join('');
      }
    }
  }

  const adminUserSearchInput = document.getElementById('adminUserSearchInput');
  if (adminUserSearchInput) {
    adminUserSearchInput.addEventListener('input', () => renderAdminUsersList());
  }

  function parsePersonalCodeEmail(email) {
    const em = String(email || '').trim();
    const mp = em.match(/^pc_(\d+)_([a-z0-9]+)@chemi-msaxureba\.app$/i);
    if (mp) {
      const raw = mp[2].toUpperCase();
      return {
        phone: mp[1],
        code: raw.length === 8 ? `${raw.slice(0, 4)}-${raw.slice(4, 8)}` : raw
      };
    }
    const ml = em.match(/^c_([a-z0-9]+)@chemi-msaxureba\.app$/i);
    if (ml) {
      const raw = ml[1].toUpperCase();
      return {
        phone: '',
        code: raw.length === 8 ? `${raw.slice(0, 4)}-${raw.slice(4, 8)}` : raw
      };
    }
    return { phone: '', code: '' };
  }

  function extractPersonalCodeFromEmail(email) {
    return parsePersonalCodeEmail(email).code;
  }

  function formatCodeShareMsg(labelName, code, congName, phone = '') {
    const cong = String(congName || state.congName || '').trim();
    const base = `${window.location.origin}${window.location.pathname}`;
    const link = cong ? `${base}?cong=${encodeURIComponent(cong)}&v=224` : `${base}?v=224`;
    const phLine = phone ? `📱 ტელეფონი: ${phone}\n` : '';
    return `${labelName ? labelName + ', ' : ''}აი თქვენი პირადი შესვლის კოდი („ჩემი მსახურება“${cong ? ' — ' + cong : ''}):\n\n${phLine}🔑 კოდი: ${code}\n🔗 ბმული: ${link}\n\nშესვლა: გახსენით ბმული → ჩაწერეთ ${phone ? 'ტელეფონი და ' : ''}კოდი → დააჭირეთ „🔑 შესვლა“.`;
  }

  function renderAdminUsersList() {
    refreshAdminCongLists();
    const users = cachedAdminUsers || [];
    const superAdmins = (window.ADMIN_EMAILS || []).map(e => e.toLowerCase());
    const isRowAdmin = (u) => (u.email && superAdmins.includes(u.email.toLowerCase())) || u.role === 'admin';
    const isRowApproved = (u) => isRowAdmin(u) || u.approved === true;

    const congFiltered = users.filter(u => {
      if (!adminUserCongFilterVal) return true;
      const c = (u.congregation || '').trim();
      if (adminUserCongFilterVal === '__none__') return !c;
      return c.toLowerCase() === adminUserCongFilterVal.toLowerCase();
    });

    const counts = {
      all: congFiltered.length,
      pending: congFiltered.filter(u => !u.blocked && !isRowApproved(u)).length,
      approved: congFiltered.filter(u => !u.blocked && isRowApproved(u)).length,
      blocked: congFiltered.filter(u => Boolean(u.blocked)).length
    };

    if (els.adminUserFilters) {
      els.adminUserFilters.querySelectorAll('[data-user-filter]').forEach(btn => {
        const f = btn.dataset.userFilter;
        btn.classList.toggle('active', f === adminUserFilter);
        const labels = {
          all: `ყველა (${counts.all})`,
          pending: `⏳ მოლოდინში (${counts.pending})`,
          approved: `✅ დადასტ. (${counts.approved})`,
          blocked: `🚫 დაბლოკ. (${counts.blocked})`
        };
        if (labels[f]) btn.textContent = labels[f];
      });
    }

    const uq = adminUserSearchInput ? adminUserSearchInput.value.trim().toLowerCase() : '';
    const filtered = congFiltered.filter(u => {
      if (adminUserFilter === 'pending' && (u.blocked || isRowApproved(u))) return false;
      if (adminUserFilter === 'approved' && (u.blocked || !isRowApproved(u))) return false;
      if (adminUserFilter === 'blocked' && !u.blocked) return false;
      if (uq) {
        const uName = ((u.profile && u.profile.name) || '').toLowerCase();
        const uEmail = (u.email || '').toLowerCase();
        const uPhone = ((u.profile && u.profile.phone) || '').toLowerCase();
        const uCode = extractPersonalCodeFromEmail(u.email).toLowerCase();
        const hay = `${uName} ${uEmail} ${uPhone} ${uCode} ${uCode.replace(/-/g, '')}`;
        if (!hay.includes(uq)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      els.adminUsersList.innerHTML = '<p class="muted-small">ამ ფილტრით მომხმარებლები არ მოიძებნა.</p>';
      return;
    }

    const amISuperAdmin = window.CloudSync && window.CloudSync.isSuperAdmin();
    const amICongAdmin = window.CloudSync && window.CloudSync.isCongAdmin();
    els.adminUsersList.innerHTML = filtered.map(u => {
      const name = (u.profile && u.profile.name) || u.email || u.uid;
      const isBlocked = Boolean(u.blocked);
      const isSuperAdmin = u.email && superAdmins.includes(u.email.toLowerCase());
      const isUserCongAdmin = !isSuperAdmin && u.role === 'admin' && u.isCongAdmin === true;
      const isUserAdmin = isSuperAdmin || u.role === 'admin';
      const approved = isUserAdmin || u.approved === true;
      const congName = (u.congregation || '').trim();
      const uPerms = (u.adminPerms && typeof u.adminPerms === 'object') ? u.adminPerms : {};
      const roleBadge = isSuperAdmin
        ? ' <span class="state-badge super-admin">👑 სუპერ ადმინი</span>'
        : (isUserCongAdmin
          ? ' <span class="state-badge super-admin">🏛️ კრების ადმინი</span>'
          : (isUserAdmin ? ' <span class="state-badge running">🛡️ დამხმარე ადმინი</span>' : ''));
      const statusBadge = isBlocked
        ? ' <span class="state-badge danger">🚫 დაბლოკილი</span>'
        : (!approved ? ' <span class="state-badge pending">⏳ მოლოდინში</span>' : '');
      const congBadge = congName
        ? ` <span class="cong-member-pill">🏛️ ${escapeHtml(congName)}</span>`
        : '';
      const permLabels = [];
      if (!isSuperAdmin && !isUserCongAdmin && isUserAdmin) {
        if (uPerms.lifeMinistry) permLabels.push('📖 ცხოვრება და მსახურება');
        if (uPerms.publicTalks) permLabels.push('🎤 საჯარო-საგუშაგო');
        if (uPerms.announcements) permLabels.push('📢 განცხადებები');
        if (uPerms.ownGroup) permLabels.push('👥 თავისი ჯგუფი');
        if (uPerms.congregation) permLabels.push('📢 კრება');
        if (uPerms.territories) permLabels.push('🗺️ უბნები');
        if (uPerms.reports) permLabels.push('📊 ანგარიშები');
        if (uPerms.users) permLabels.push('👥 წევრები');
        if (uPerms.allGroups) permLabels.push('📑 ყველა ჯგუფი');
      }
      const permsRow = (!isSuperAdmin && !isUserCongAdmin && isUserAdmin)
        ? `<div style="margin-top:4px;">${permLabels.length > 0 ? permLabels.map(pl => `<span class="perm-mini-pill">${pl}</span>`).join('') : '<span class="perm-mini-pill">⚠️ უფლებების გარეშე</span>'}</div>`
        : '';
      const canManageMember = amISuperAdmin || (amICongAdmin && !isSuperAdmin && !isUserCongAdmin) || !isUserAdmin;
      const congBtn = amISuperAdmin
        ? `<button class="btn btn-sm btn-secondary" type="button" data-cong-uid="${u.uid}" data-cong-cur="${escapeHtml(congName)}" title="კრების მითითება / შეცვლა">🏛️ ${congName ? 'შეცვლა' : 'კრება'}</button>`
        : '';
      const approveBtn = (!isUserAdmin && !isBlocked)
        ? `<button class="btn btn-sm ${approved ? 'btn-secondary' : 'btn-success'}" type="button" data-approve-uid="${u.uid}" data-approved="${approved}">
             ${approved ? 'მოლოდინში' : '✅ დადასტურება'}
           </button>`
        : '';
      const canEditPerms = !isSuperAdmin && (amISuperAdmin || (amICongAdmin && !isUserCongAdmin));
      const adminToggleBtn = !canEditPerms
        ? ''
        : `<button class="btn btn-sm ${isUserAdmin ? 'btn-secondary' : 'btn-primary'}" type="button" data-perms-uid="${u.uid}">
             ${isUserAdmin ? '🛡️ უფლებები' : '🛡️ ადმინი'}
           </button>`;
      const blockBtn = (!isSuperAdmin && canManageMember)
        ? `<button class="btn btn-sm ${isBlocked ? 'btn-success' : 'btn-danger'}" type="button" data-block-uid="${u.uid}" data-blocked="${isBlocked}">
             ${isBlocked ? 'განბლოკვა' : 'დაბლოკვა'}
           </button>`
        : '';
      const phone = (u.profile && typeof u.profile.phone === 'string') ? u.profile.phone.trim() : '';
      const phoneHtml = phone
        ? ` • <a href="tel:${escapeHtml(phone)}" style="color:inherit; text-decoration:underline;">📞 ${escapeHtml(phone)}</a>`
        : '';
      const previewBtn = amISuperAdmin
        ? `<button class="btn btn-sm btn-secondary" type="button" data-preview-uid="${u.uid}" title="ნახვა, რას დაინახავს ეს მომხმარებელი">👁️</button>`
        : '';
      const parsedPc = parsePersonalCodeEmail(u.email);
      const pCode = parsedPc.code;
      const pBoundPhone = parsedPc.phone || phone;
      const pCodeMsg = pCode ? formatCodeShareMsg(name, pCode, congName, pBoundPhone) : '';
      const pCodeEnc = pCode ? encodeURIComponent(pCodeMsg) : '';
      const pCodeRowHtml = pCode
        ? `<div style="margin-top:4px; display:flex; align-items:center; gap:5px; flex-wrap:wrap;">
             <span class="state-badge running">🔑 ${escapeHtml(pCode)}${parsedPc.phone ? ` • 📱 ${escapeHtml(parsedPc.phone)}` : ''}</span>
             <button class="btn btn-sm btn-secondary" type="button" data-copy-pcode="${escapeHtml(pCodeMsg)}" style="padding:2px 7px; font-size:0.75rem;" title="კოდის კოპირება">📋 კოპირება</button>
             <a class="btn btn-sm btn-success" href="https://wa.me/?text=${pCodeEnc}" target="_blank" rel="noopener" style="padding:2px 7px; font-size:0.75rem; text-decoration:none;">💬 WA</a>
             <a class="btn btn-sm btn-secondary" href="viber://forward?text=${pCodeEnc}" style="padding:2px 7px; font-size:0.75rem; text-decoration:none;">🟣 Viber</a>
           </div>`
        : '';
      const phoneLoginMatch = String(u.email || '').match(/^p(\d+)@chemi-msaxureba\.app$/i);
      const loginSubText = pCode
        ? 'კოდით შესული'
        : (phoneLoginMatch ? `📱 ტელ. რეგისტრაცია (${phoneLoginMatch[1]})` : (u.email || ''));
      return `
        <div class="admin-row">
          <div>
            <div class="admin-row-title">${escapeHtml(name)}${roleBadge}${statusBadge}${congBadge}</div>
            <div class="admin-row-sub">${escapeHtml(loginSubText)}${phoneHtml}</div>
            ${pCodeRowHtml}
            ${permsRow}
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end;">
            ${previewBtn}
            ${congBtn}
            ${approveBtn}
            ${adminToggleBtn}
            ${blockBtn}
          </div>
        </div>`;
    }).join('');

    els.adminUsersList.querySelectorAll('[data-copy-pcode]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const msg = btn.dataset.copyPcode || '';
        if (!msg) return;
        try {
          await navigator.clipboard.writeText(msg);
          showToast('კოდი დაკოპირდა 📋✓');
        } catch {
          prompt('დააკოპირეთ კოდი:', msg);
        }
      });
    });

    els.adminUsersList.querySelectorAll('[data-cong-uid]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uid = btn.dataset.congUid;
        const cur = btn.dataset.congCur || state.congName || '';
        const entered = prompt('მიუთითეთ კრების სახელი:', cur);
        if (entered === null) return;
        const clean = entered.trim();
        try {
          await window.CloudSync.setUserCongregation(uid, clean);
          const myUid = window.CloudSync.getUser() && window.CloudSync.getUser().uid;
          if (myUid === uid) {
            state.userCongregation = clean;
            updateCloudUserCongBadge();
          }
          await loadAdminUsers();
          showToast(clean ? `კრება მიენიჭა: 🏛️ ${clean}` : 'კრების ჩანაწერი გასუფთავდა');
        } catch {
          showToast('კრების შეცვლა ვერ მოხერხდა');
        }
      });
    });

    els.adminUsersList.querySelectorAll('[data-approve-uid]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uid = btn.dataset.approveUid;
        const nextApproved = btn.dataset.approved !== 'true';
        try {
          await window.CloudSync.setUserApproved(uid, nextApproved);
          await loadAdminUsers();
          showToast(nextApproved ? 'წევრი დადასტურდა ✅' : 'წევრი გადაყვანილია მოლოდინში ⏳');
        } catch {
          showToast('დადასტურება ვერ მოხერხდა');
        }
      });
    });

    els.adminUsersList.querySelectorAll('[data-preview-uid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.previewUid;
        const target = (cachedAdminUsers || []).find(x => x.uid === uid);
        if (!target || !els.adminPreviewModal || !els.adminPreviewBody) return;
        const tName = (target.profile && target.profile.name) || target.email || uid;
        const isSup = target.email && superAdmins.includes(target.email.toLowerCase());
        const isAdm = isSup || target.role === 'admin';
        const isCongAdm = !isSup && target.role === 'admin' && target.isCongAdmin === true;
        const p = (target.adminPerms && typeof target.adminPerms === 'object') ? target.adminPerms : {};
        const cong = (target.congregation || target.congId || '').trim();
        const isBlocked = Boolean(target.blocked);
        const isAppr = isAdm || target.approved === true;
        const eff = (k) => isSup || isCongAdm || Boolean(p[k]);
        const hasAny = isSup || (isAdm && (isCongAdm || Object.values(p).some(Boolean)));
        const warnings = [];
        if (isBlocked) warnings.push('🚫 მომხმარებელი დაბლოკილია — აპში ვერ შევა.');
        if (!isAppr && !isBlocked) warnings.push('⏳ დადასტურებული არ არის — გაჩერდება მოლოდინის ეკრანზე.');
        if (!cong) warnings.push('⚠️ კრების სახელი არ უწერია — ჯგუფებსა და უბნებს ვერ დაინახავს.');
        if (isAdm && !isCongAdm && !isSup && !Object.values(p).some(Boolean)) {
          warnings.push('⚠️ ადმინია, მაგრამ არცერთი უფლება არ აქვს მონიშნული.');
        }
        const row = (on, label) => `<div style="padding:5px 8px; border-radius:8px; background:${on ? 'rgba(16,185,129,0.12)' : 'rgba(148,163,184,0.12)'};">${on ? '✅' : '—'} ${label}</div>`;
        els.adminPreviewBody.innerHTML = `
          <div style="padding:8px 10px; border-radius:10px; background:rgba(59,130,246,0.10);">
            <div><strong>👤 ${escapeHtml(tName)}</strong></div>
            <div class="muted-small">${escapeHtml(target.email || '')}</div>
            <div style="margin-top:4px;">სტატუსი: <strong>${isSup ? '👑 სუპერ ადმინი' : isCongAdm ? '🏛️ კრების ადმინი' : isAdm ? '🛡️ დამხმარე ადმინი' : '👤 მაუწყებელი'}</strong></div>
            <div>კრება: <strong>${escapeHtml(cong || '— არ არის —')}</strong></div>
            <div>ადმინ-პანელის ღილაკი: <strong>${hasAny ? 'ჩანს ✅' : 'არ ჩანს —'}</strong></div>
          </div>
          ${warnings.length ? `<div style="padding:8px 10px; border-radius:10px; background:rgba(245,158,11,0.16); border:1px solid rgba(245,158,11,0.45);">${warnings.map(w => `<div>${w}</div>`).join('')}</div>` : ''}
          <div style="display:flex; flex-direction:column; gap:4px;">
            ${row(eff('lifeMinistry') || eff('congregation'), '📖 ცხოვრება და მსახურება')}
            ${row(eff('publicTalks') || eff('congregation'), '🎤 საჯარო-საგუშაგო')}
            ${row(eff('announcements') || eff('congregation'), '📢 განცხადებები')}
            ${row(eff('ownGroup'), '👥 მხოლოდ თავისი ჯგუფის ნახვა')}
            ${row(eff('territories'), '🗺️ უბნების მართვა (+ შექმნა და სწრაფი პანელი)')}
            ${row(eff('reports'), '📊 ანგარიშები')}
            ${row(eff('users'), '👥 წევრების მართვა')}
            ${row(eff('allGroups'), '📑 ყველა ჯგუფის ჯამი')}
          </div>`;
        els.adminPreviewModal.classList.remove('hidden');
      });
    });

    els.adminUsersList.querySelectorAll('[data-perms-uid]').forEach(btn => {
      btn.addEventListener('click', () => {
        const uid = btn.dataset.permsUid;
        const target = (cachedAdminUsers || []).find(x => x.uid === uid);
        if (!target || !els.adminPermsModal) return;
        const name = (target.profile && target.profile.name) || target.email || uid;
        const isUserAdmin = target.role === 'admin';
        const p = (target.adminPerms && typeof target.adminPerms === 'object') ? target.adminPerms : {};
        els.adminPermsUidInput.value = uid;
        els.adminPermsUserInfo.textContent = `👤 ${name}${target.email ? ` (${target.email})` : ''}`;
        els.permIsAdminToggle.checked = isUserAdmin;
        const isSuper = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin());
        if (els.permIsCongAdminWrap) {
          els.permIsCongAdminWrap.classList.toggle('hidden', !isSuper || !isUserAdmin);
        }
        if (els.permIsCongAdminChk) {
          els.permIsCongAdminChk.checked = Boolean(isUserAdmin && target.isCongAdmin);
        }
        if (els.adminPermsProfileWrap) {
          els.adminPermsProfileWrap.classList.toggle('hidden', !isSuper);
        }
        if (els.adminPermsNameInput) {
          els.adminPermsNameInput.value = (target.profile && target.profile.name) || '';
        }
        if (els.adminPermsPhoneInput) {
          els.adminPermsPhoneInput.value = (target.profile && target.profile.phone) || '';
        }
        els.adminPermsCongInput.value = target.congregation || state.congName || '';
        els.adminPermsCongInput.readOnly = true;
        if (els.permLifeMinistryChk) els.permLifeMinistryChk.checked = Boolean(p.lifeMinistry);
        if (els.permPublicTalksChk) els.permPublicTalksChk.checked = Boolean(p.publicTalks);
        if (els.permAnnouncementsChk) els.permAnnouncementsChk.checked = Boolean(p.announcements);
        if (els.permOwnGroupChk) els.permOwnGroupChk.checked = Boolean(p.ownGroup);
        if (els.permCongregationChk) els.permCongregationChk.checked = Boolean(p.congregation);
        els.permTerritoriesChk.checked = Boolean(p.territories);
        els.permReportsChk.checked = Boolean(p.reports);
        els.permUsersChk.checked = Boolean(p.users);
        if (els.permAllGroupsChk) els.permAllGroupsChk.checked = Boolean(p.allGroups);
        els.adminPermsCheckboxes.classList.toggle('hidden', !els.permIsAdminToggle.checked || (isSuper && els.permIsCongAdminChk && els.permIsCongAdminChk.checked));
        els.adminPermsModal.classList.remove('hidden');
      });
    });

    els.adminUsersList.querySelectorAll('[data-block-uid]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const uid = btn.dataset.blockUid;
        const nextBlocked = btn.dataset.blocked !== 'true';
        await window.CloudSync.setUserBlocked(uid, nextBlocked);
        await loadAdminUsers();
        showToast(nextBlocked ? 'მომხმარებელი დაიბლოკა' : 'წვდომა აღდგა');
      });
    });
  }

  if (els.permIsAdminToggle && els.adminPermsCheckboxes) {
    els.permIsAdminToggle.addEventListener('change', () => {
      const isSuper = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin());
      const on = Boolean(els.permIsAdminToggle.checked);
      if (els.permIsCongAdminWrap) els.permIsCongAdminWrap.classList.toggle('hidden', !isSuper || !on);
      if (!on && els.permIsCongAdminChk) els.permIsCongAdminChk.checked = false;
      const isCongAdmChecked = Boolean(isSuper && els.permIsCongAdminChk && els.permIsCongAdminChk.checked);
      els.adminPermsCheckboxes.classList.toggle('hidden', !on || isCongAdmChecked);
    });
  }
  if (els.permIsCongAdminChk && els.adminPermsCheckboxes) {
    els.permIsCongAdminChk.addEventListener('change', () => {
      els.adminPermsCheckboxes.classList.toggle('hidden', Boolean(els.permIsCongAdminChk.checked));
    });
  }
  if (els.closeAdminPreviewModalBtn && els.adminPreviewModal) {
    els.closeAdminPreviewModalBtn.addEventListener('click', () => els.adminPreviewModal.classList.add('hidden'));
  }
  if (els.adminPreviewModal) {
    els.adminPreviewModal.addEventListener('click', (e) => {
      if (e.target === els.adminPreviewModal) els.adminPreviewModal.classList.add('hidden');
    });
  }
  if (els.closeAdminPermsModalBtn && els.adminPermsModal) {
    els.closeAdminPermsModalBtn.addEventListener('click', () => els.adminPermsModal.classList.add('hidden'));
  }
  if (els.adminPermsModal) {
    els.adminPermsModal.addEventListener('click', (e) => {
      if (e.target === els.adminPermsModal) els.adminPermsModal.classList.add('hidden');
    });
  }
  if (els.adminPermsForm) {
    els.adminPermsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const uid = els.adminPermsUidInput.value;
      if (!uid) return;
      const isSuper = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin());
      const makeAdmin = Boolean(els.permIsAdminToggle.checked);
      const makeCongAdmin = isSuper ? Boolean(els.permIsCongAdminChk && els.permIsCongAdminChk.checked) : null;
      const cong = isSuper ? els.adminPermsCongInput.value.trim() : null;
      const perms = {
        congregation: Boolean(els.permCongregationChk && els.permCongregationChk.checked),
        lifeMinistry: Boolean(els.permLifeMinistryChk && els.permLifeMinistryChk.checked),
        publicTalks: Boolean(els.permPublicTalksChk && els.permPublicTalksChk.checked),
        announcements: Boolean(els.permAnnouncementsChk && els.permAnnouncementsChk.checked),
        ownGroup: Boolean(els.permOwnGroupChk && els.permOwnGroupChk.checked),
        territories: Boolean(els.permTerritoriesChk.checked),
        reports: Boolean(els.permReportsChk.checked),
        users: Boolean(els.permUsersChk.checked),
        allGroups: Boolean(els.permAllGroupsChk && els.permAllGroupsChk.checked)
      };
      try {
        await window.CloudSync.setUserAdminRoleAndPerms(uid, makeAdmin, perms, cong, makeCongAdmin);
        if (isSuper && window.CloudSync.setUserNameAndPhone) {
          const nextName = els.adminPermsNameInput ? els.adminPermsNameInput.value.trim() : '';
          const nextPhone = els.adminPermsPhoneInput ? els.adminPermsPhoneInput.value.trim() : '';
          await window.CloudSync.setUserNameAndPhone(uid, nextName, nextPhone);
        }
        fgFullAccessLoaded = false;
        els.adminPermsModal.classList.add('hidden');
        await loadAdminUsers();
        showToast(makeAdmin ? 'ადმინის უფლებები შენახულია 🛡️✓' : 'ადმინის უფლება მოიხსნა');
      } catch {
        showToast('უფლებების შენახვა ვერ მოხერხდა');
      }
    });
  }

  // 1-Click Free Personal Login Code Generator (in Admin -> Users)
  const genCodeBtn = document.getElementById('adminGenPersonalCodeBtn');
  const genCodeNameInput = document.getElementById('adminGenCodeNameInput');
  const genCodePhoneInput = document.getElementById('adminGenCodePhoneInput');
  const genCodeResult = document.getElementById('adminGenCodeResult');
  const genCodeText = document.getElementById('adminGenCodeText');
  const genCodeCopyBtn = document.getElementById('adminGenCodeCopyBtn');
  const genCodeWaBtn = document.getElementById('adminGenCodeWaBtn');
  const genCodeViberBtn = document.getElementById('adminGenCodeViberBtn');
  let latestPersonalCodeMsg = '';

  if (genCodeBtn && genCodeResult && genCodeText) {
    genCodeBtn.addEventListener('click', () => {
      const phRaw = genCodePhoneInput ? genCodePhoneInput.value.trim() : '';
      const phDigits = phRaw.replace(/\D+/g, '');
      if (phDigits.length < 6) {
        showToast('ჩაწერეთ მაუწყებლის ტელეფონის ნომერი');
        if (genCodePhoneInput) genCodePhoneInput.focus();
        return;
      }
      const code = (window.CloudSync && window.CloudSync.generateClaimCode)
        ? window.CloudSync.generateClaimCode()
        : `${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      const labelName = genCodeNameInput ? genCodeNameInput.value.trim() : '';
      const cong = (state.congName || (window.CloudSync && window.CloudSync.getActiveCongregation && window.CloudSync.getActiveCongregation()) || '').trim();
      latestPersonalCodeMsg = formatCodeShareMsg(labelName, code, cong, phRaw);
      genCodeText.textContent = `${code} (📱 ${phRaw})`;
      const enc = encodeURIComponent(latestPersonalCodeMsg);
      if (genCodeWaBtn) genCodeWaBtn.href = `https://wa.me/?text=${enc}`;
      if (genCodeViberBtn) genCodeViberBtn.href = `viber://forward?text=${enc}`;
      genCodeResult.classList.remove('hidden');
      showToast(`კოდი შეიქმნა: ${code} ✓`);
    });
  }
  if (genCodeCopyBtn) {
    genCodeCopyBtn.addEventListener('click', async () => {
      if (!latestPersonalCodeMsg) return;
      try {
        await navigator.clipboard.writeText(latestPersonalCodeMsg);
        showToast('კოდი და მოწვევის ტექსტი დაკოპირდა 📋✓');
      } catch {
        prompt('დააკოპირეთ ტექსტი:', latestPersonalCodeMsg);
      }
    });
  }

  // Super Admin: Congregation Admin Registration Keys Management
  async function loadAdminCongKeys() {
    if (!els.adminCongKeysList || !window.CloudSync || !window.CloudSync.isSuperAdmin()) return;
    try {
      const keys = await window.CloudSync.fetchCongregationKeys();
      if (!keys.length) {
        els.adminCongKeysList.innerHTML = '<p class="muted-small">კრების ადმინის კოდები ჯერ არ შექმნილა.</p>';
        return;
      }
      els.adminCongKeysList.innerHTML = keys.map(k => {
        const displayCode = k.displayCode || k.claimCode || '';
        const statusBadge = k.revoked
          ? '<span class="state-badge danger">🚫 გაუქმებული</span>'
          : (k.claimed
            ? `<span class="state-badge running">✅ გამოყენებული</span>`
            : '<span class="state-badge pending">🟢 თავისუფალი</span>');
        const emailLine = k.allowedEmail ? ` • 📧 ${escapeHtml(k.allowedEmail)}` : '';
        const claimedBy = k.claimed && k.claimedByEmail ? `<div class="admin-row-sub">👤 გაააქტიურა: ${escapeHtml(k.claimedByEmail)}</div>` : '';
        const appBase = `${window.location.origin}${window.location.pathname}`;
        const inviteMsg = `🏛️ კრება: ${k.congName}\n🔢 კრების ნომერი: ${k.congNumber}\n🔑 1-ჯერადი კოდი: ${displayCode}\n🔗 აპი: ${appBase}?cong=${encodeURIComponent(k.congName)}&v=224\n\nშედით Google-ით და დააჭირეთ „🛡️ კრების ადმინი ვარ — კოდის შეყვანა“.`;
        return `
          <div class="admin-row">
            <div style="min-width:0; flex:1;">
              <div class="admin-row-title">🏛️ ${escapeHtml(k.congName)} ${statusBadge}</div>
              <div class="admin-row-sub">№ ${escapeHtml(k.congNumber)} • კოდი: <strong>${escapeHtml(displayCode)}</strong>${emailLine}</div>
              ${claimedBy}
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end;">
              ${!k.claimed && !k.revoked ? `<button class="btn btn-sm btn-secondary" type="button" data-key-copy="${escapeHtml(inviteMsg)}" title="მოწვევის ტექსტის კოპირება">📋</button>` : ''}
              ${!k.claimed && !k.revoked ? `<a class="btn btn-sm btn-success" href="https://wa.me/?text=${encodeURIComponent(inviteMsg)}" target="_blank" rel="noopener" title="WhatsApp-ით გაგზავნა" style="text-decoration:none; display:inline-flex; align-items:center;">💬</a>` : ''}
              ${!k.claimed ? `<button class="btn btn-sm ${k.revoked ? 'btn-success' : 'btn-secondary'}" type="button" data-key-revoke="${escapeHtml(k.id)}" data-key-revoked="${Boolean(k.revoked)}">${k.revoked ? 'აღდგენა' : '🚫'}</button>` : ''}
              <button class="btn btn-sm btn-danger" type="button" data-key-del="${escapeHtml(k.id)}" title="წაშლა">🗑️</button>
            </div>
          </div>`;
      }).join('');

      els.adminCongKeysList.querySelectorAll('[data-key-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(btn.dataset.keyCopy);
            showToast('კრების კოდი და ინსტრუქცია დაკოპირდა 📋');
          } catch {
            showToast('კოპირება ვერ მოხერხდა');
          }
        });
      });
      els.adminCongKeysList.querySelectorAll('[data-key-revoke]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const nextRevoked = btn.dataset.keyRevoked !== 'true';
          try {
            await window.CloudSync.setCongregationKeyRevoked(btn.dataset.keyRevoke, nextRevoked);
            await loadAdminCongKeys();
            showToast(nextRevoked ? 'კოდი გაუქმდა 🚫' : 'კოდი აღდგა ✓');
          } catch {
            showToast('შეცვლა ვერ მოხერხდა');
          }
        });
      });
      els.adminCongKeysList.querySelectorAll('[data-key-del]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm('ნამდვილად წავშალოთ ეს ჩანაწერი?')) return;
          try {
            await window.CloudSync.deleteCongregationKey(btn.dataset.keyDel);
            await loadAdminCongKeys();
            showToast('წაიშალა 🗑️');
          } catch {
            showToast('წაშლა ვერ მოხერხდა');
          }
        });
      });
    } catch {
      els.adminCongKeysList.innerHTML = '<p class="muted-small">კოდების ჩატვირთვა ვერ მოხერხდა.</p>';
    }
  }

  if (els.keyGenerateCodeBtn && els.keyClaimCodeInput) {
    els.keyGenerateCodeBtn.addEventListener('click', () => {
      if (window.CloudSync) els.keyClaimCodeInput.value = window.CloudSync.generateClaimCode();
    });
  }
  if (els.adminRefreshKeysBtn) {
    els.adminRefreshKeysBtn.addEventListener('click', loadAdminCongKeys);
  }
  if (els.adminCongKeyForm) {
    els.adminCongKeyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!window.CloudSync || !window.CloudSync.isSuperAdmin()) return;
      try {
        await window.CloudSync.createCongregationKey({
          congName: els.keyCongNameInput ? els.keyCongNameInput.value : '',
          congNumber: els.keyCongNumberInput ? els.keyCongNumberInput.value : '',
          claimCode: els.keyClaimCodeInput ? els.keyClaimCodeInput.value : '',
          allowedEmail: els.keyAllowedEmailInput ? els.keyAllowedEmailInput.value : ''
        });
        if (els.keyCongNameInput) els.keyCongNameInput.value = '';
        if (els.keyCongNumberInput) els.keyCongNumberInput.value = '';
        if (els.keyAllowedEmailInput) els.keyAllowedEmailInput.value = '';
        if (els.keyClaimCodeInput) els.keyClaimCodeInput.value = window.CloudSync.generateClaimCode();
        await loadAdminCongKeys();
        showToast('კრების 1-ჯერადი კოდი შეიქმნა 🔑✓');
      } catch (err) {
        showToast((err && err.message) || 'კოდის შექმნა ვერ მოხერხდა');
      }
    });
  }

  if (els.adminUserCongFilter) {
    els.adminUserCongFilter.addEventListener('change', () => {
      adminUserCongFilterVal = els.adminUserCongFilter.value || '';
      renderAdminUsersList();
    });
  }

  if (els.adminUserFilters) {
    els.adminUserFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-user-filter]');
      if (!chip) return;
      adminUserFilter = chip.dataset.userFilter;
      renderAdminUsersList();
    });
  }

  async function loadAdminUsers() {
    const users = await window.CloudSync.fetchAllUsers();
    cachedAdminUsers = users;
    window.CloudSync.backfillDirectoryFromUsers(users).catch(() => {});

    // Populate territory assign dropdown (scoped to active congregation)
    const activeCongId = (window.CloudSync && window.CloudSync.getActiveCongId) ? window.CloudSync.getActiveCongId() : '';
    const options = ['<option value="">— ჯერ თავისუფალი იყოს —</option>'];
    for (const u of users) {
      if (u.blocked) continue;
      if (activeCongId && (u.congId || window.CloudSync.normalizeCongId(u.congregation)) !== activeCongId) continue;
      const uName = (u.profile && u.profile.name) || u.email || u.uid;
      options.push(`<option value="${escapeHtml(u.uid)}" data-name="${escapeHtml(uName)}">${escapeHtml(uName)}</option>`);
    }
    els.adminTerrAssignSelect.innerHTML = options.join('');

    renderAdminUsersList();
  }

  // ---- Online Presence Heartbeat & Super Admin Live Viewer ----
  let presenceTimer = null;
  let presenceUnsub = null;
  let presenceRefreshTimer = null;
  let lastPresenceList = [];
  const ONLINE_WINDOW_MS = 3 * 60 * 1000; // active within last 3 minutes

  function sendPresencePing() {
    if (document.visibilityState !== 'visible') return;
    if (window.CloudSync && window.CloudSync.sendPresenceHeartbeat) {
      window.CloudSync.sendPresenceHeartbeat((state.profile && state.profile.name) || '');
    }
  }

  function startPresenceHeartbeat() {
    stopPresenceHeartbeat();
    sendPresencePing();
    presenceTimer = setInterval(sendPresencePing, 60 * 1000);
    document.addEventListener('visibilitychange', sendPresencePing);
  }

  function stopPresenceHeartbeat() {
    if (presenceTimer) { clearInterval(presenceTimer); presenceTimer = null; }
    document.removeEventListener('visibilitychange', sendPresencePing);
  }

  function formatAgoKa(ms) {
    const sec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (sec < 35) return 'ახლა';
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min} წთ წინ`;
    const hrs = Math.floor(min / 60);
    if (hrs < 24) return `${hrs} სთ წინ`;
    const days = Math.floor(hrs / 24);
    return `${days} დღის წინ`;
  }

  function renderOnlinePresence() {
    const isSuper = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin && window.CloudSync.isSuperAdmin());
    if (!isSuper) {
      if (els.adminOnlineBox) els.adminOnlineBox.classList.add('hidden');
      if (els.homeOnlineBox) els.homeOnlineBox.classList.add('hidden');
      return;
    }
    const now = Date.now();
    const sorted = (lastPresenceList || [])
      .filter(p => p && Number(p.lastSeenMs) > 0)
      .sort((a, b) => Number(b.lastSeenMs) - Number(a.lastSeenMs));
    const online = sorted.filter(p => (now - Number(p.lastSeenMs)) <= ONLINE_WINDOW_MS);
    const recent = sorted.filter(p => (now - Number(p.lastSeenMs)) > ONLINE_WINDOW_MS).slice(0, 8);

    const makeChip = (p, isOn) => {
      const label = p.name ? `${escapeHtml(p.name)}` : escapeHtml((p.email || p.uid || 'უცნობი').split('@')[0]);
      const fullTitle = escapeHtml(p.email || '');
      const dot = isOn ? '<span class="admin-online-dot"></span>' : '🕒';
      return `<span class="admin-online-chip" title="${fullTitle}">${dot} ${label} <span class="muted-small">• ${formatAgoKa(Number(p.lastSeenMs))}</span></span>`;
    };

    const onlineHtml = online.length === 0
      ? '<span class="muted-small">ახლა არავინ ჩანს.</span>'
      : online.map(p => makeChip(p, true)).join('');

    if (els.adminOnlineBox && els.adminOnlineList && els.adminOnlineCount) {
      els.adminOnlineBox.classList.remove('hidden');
      els.adminOnlineCount.textContent = String(online.length);
      els.adminOnlineList.innerHTML = onlineHtml;
    }

    if (els.homeOnlineBox && els.homeOnlineList && els.homeOnlineCount) {
      els.homeOnlineBox.classList.remove('hidden');
      els.homeOnlineCount.textContent = String(online.length);
      els.homeOnlineList.innerHTML = onlineHtml;
      if (els.homeRecentWrap && els.homeRecentList) {
        if (recent.length === 0) {
          els.homeRecentWrap.classList.add('hidden');
        } else {
          els.homeRecentWrap.classList.remove('hidden');
          els.homeRecentList.innerHTML = recent.map(p => makeChip(p, false)).join('');
        }
      }
    }
  }

  if (els.enterPublisherPreviewBtn) {
    els.enterPublisherPreviewBtn.addEventListener('click', () => {
      if (!window.CloudSync || !window.CloudSync.setPreviewAsPublisher) return;
      window.CloudSync.setPreviewAsPublisher(true);
      if (els.publisherPreviewBanner) els.publisherPreviewBanner.classList.remove('hidden');
      if (els.adminModal) els.adminModal.classList.add('hidden');
      const u = window.CloudSync.getUser ? window.CloudSync.getUser() : null;
      if (u) updateCloudUI(u, false);
      renderOnlinePresence();
      updateQuickEditButtonsVisibility();
      updateMyGroupBtnVisibility();
      renderAdminFieldGroupsSummary();
      showToast('👁️ მაუწყებლის ხედი ჩართულია');
    });
  }
  if (els.exitPublisherPreviewBtn) {
    els.exitPublisherPreviewBtn.addEventListener('click', () => {
      if (!window.CloudSync || !window.CloudSync.setPreviewAsPublisher) return;
      window.CloudSync.setPreviewAsPublisher(false);
      if (els.publisherPreviewBanner) els.publisherPreviewBanner.classList.add('hidden');
      const u = window.CloudSync.getUser ? window.CloudSync.getUser() : null;
      if (u) updateCloudUI(u, true);
      renderOnlinePresence();
      updateQuickEditButtonsVisibility();
      updateMyGroupBtnVisibility();
      renderAdminFieldGroupsSummary();
      render();
      showToast('🛡️ დაბრუნდით ადმინის რეჟიმში');
    });
  }

  if (els.homeOnlineToggleBtn && els.homeOnlineDetails) {
    els.homeOnlineToggleBtn.addEventListener('click', () => {
      const hidden = els.homeOnlineDetails.classList.toggle('hidden');
      els.homeOnlineToggleBtn.textContent = hidden ? '▶' : '▼';
    });
  }

  function startOnlinePresenceListener() {
    stopOnlinePresenceListener();
    if (!window.CloudSync || !window.CloudSync.subscribeOnlinePresence || !window.CloudSync.isSuperAdmin()) return;
    presenceUnsub = window.CloudSync.subscribeOnlinePresence((list) => {
      lastPresenceList = list;
      renderOnlinePresence();
    });
    presenceRefreshTimer = setInterval(renderOnlinePresence, 30 * 1000);
  }

  function stopOnlinePresenceListener() {
    if (presenceUnsub) { try { presenceUnsub(); } catch {} presenceUnsub = null; }
    if (presenceRefreshTimer) { clearInterval(presenceRefreshTimer); presenceRefreshTimer = null; }
    if (els.adminOnlineBox) els.adminOnlineBox.classList.add('hidden');
    if (els.homeOnlineBox) els.homeOnlineBox.classList.add('hidden');
  }

  // ---- Super Admin Deleted Items Archive (Recycle Bin) ----
  let adminArchiveCache = [];
  const ARCHIVE_KIND_LABELS = {
    chatMessage: '💬 შეტყობინება',
    fieldGroup: '👥 ჯგუფი',
    territory: '🗺️ უბანი'
  };

  async function loadAdminArchive() {
    if (!els.adminArchiveBox || !els.adminArchiveList) return;
    if (!window.CloudSync || !window.CloudSync.isSuperAdmin || !window.CloudSync.isSuperAdmin()) {
      els.adminArchiveBox.classList.add('hidden');
      return;
    }
    els.adminArchiveBox.classList.remove('hidden');
    try {
      adminArchiveCache = await window.CloudSync.fetchDeletedArchive();
    } catch (err) {
      console.warn('loadAdminArchive err:', err);
      adminArchiveCache = [];
    }
    if (els.adminArchiveCount) els.adminArchiveCount.textContent = String(adminArchiveCache.length);
    if (adminArchiveCache.length === 0) {
      els.adminArchiveList.innerHTML = '<p class="muted-small">არქივი ცარიელია.</p>';
      return;
    }
    els.adminArchiveList.innerHTML = adminArchiveCache.map(item => {
      const kindLbl = ARCHIVE_KIND_LABELS[item.kind] || '📄 ჩანაწერი';
      const ago = item.deletedAtMs ? formatAgoKa(Number(item.deletedAtMs)) : '';
      const editBtn = item.kind === 'chatMessage'
        ? `<button class="btn btn-sm btn-secondary" type="button" data-arch-edit="${escapeHtml(item.archiveId)}">✏️ ჩასწორება</button>`
        : '';
      return `
        <div class="admin-row">
          <div style="width:100%; min-width:0;">
            <div class="admin-row-title">${kindLbl} — ${escapeHtml(item.title || '')}</div>
            <div class="admin-row-sub">${escapeHtml(item.summary || '')}</div>
            <div class="muted-small">წაშალა: ${escapeHtml(item.deletedBy || '—')} • ${ago}</div>
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button class="btn btn-sm btn-success" type="button" data-arch-restore="${escapeHtml(item.archiveId)}">♻️ აღდგენა</button>
            ${editBtn}
            <button class="btn btn-sm btn-danger" type="button" data-arch-del="${escapeHtml(item.archiveId)}">✕</button>
          </div>
        </div>`;
    }).join('');
  }

  if (els.adminRefreshArchiveBtn) {
    els.adminRefreshArchiveBtn.addEventListener('click', loadAdminArchive);
  }
  if (els.adminArchiveList) {
    els.adminArchiveList.addEventListener('click', async (e) => {
      const restoreBtn = e.target.closest('[data-arch-restore]');
      if (restoreBtn) {
        const item = adminArchiveCache.find(x => x.archiveId === restoreBtn.dataset.archRestore);
        if (!item) return;
        try {
          await window.CloudSync.restoreDeletedArchiveItem(item, null);
          showToast('ჩანაწერი აღდგა ✓');
          await loadAdminArchive();
        } catch (err) {
          console.warn('restore err:', err);
          showToast('აღდგენა ვერ მოხერხდა');
        }
        return;
      }
      const editBtn = e.target.closest('[data-arch-edit]');
      if (editBtn) {
        const item = adminArchiveCache.find(x => x.archiveId === editBtn.dataset.archEdit);
        if (!item) return;
        const curText = (item.payload && item.payload.text) || item.summary || '';
        const nextText = prompt('ჩაასწორეთ ტექსტი აღდგენამდე:', curText);
        if (nextText === null) return;
        try {
          await window.CloudSync.restoreDeletedArchiveItem(item, nextText);
          showToast('ჩასწორებული შეტყობინება აღდგა ✓');
          await loadAdminArchive();
        } catch (err) {
          console.warn('edit restore err:', err);
          showToast('აღდგენა ვერ მოხერხდა');
        }
        return;
      }
      const delBtn = e.target.closest('[data-arch-del]');
      if (delBtn) {
        const id = delBtn.dataset.archDel;
        if (!confirm('სამუდამოდ წაიშალოს არქივიდან?')) return;
        try {
          await window.CloudSync.deleteArchiveItemForever(id);
          showToast('სამუდამოდ წაიშალა');
          await loadAdminArchive();
        } catch {
          showToast('წაშლა ვერ მოხერხდა');
        }
      }
    });
  }

  els.adminRefreshUsersBtn.addEventListener('click', () => {
    loadAdminUsers();
    loadAdminArchive();
  });

  // Assigned & Available Territories (Publisher View)
  let assignedTerritories = [];
  let availableTerritories = [];
  let terrViewMode = 'mine'; // 'available' | 'mine'
  const expandedAssignedIds = new Set();

  function setTerrViewMode(mode) {
    terrViewMode = mode;
    els.showAvailableTerrBtn.classList.toggle('active', mode === 'available');
    els.showMyTerrBtn.classList.toggle('active', mode === 'mine');
    els.availableMapsContainer.classList.toggle('hidden', mode !== 'available');
    els.myTerritoriesContainer.classList.toggle('hidden', mode !== 'mine');
  }

  els.showAvailableTerrBtn.addEventListener('click', () => setTerrViewMode('available'));
  els.showMyTerrBtn.addEventListener('click', () => setTerrViewMode('mine'));

  async function loadAssignedTerritories() {
    if (!window.CloudSync || !window.CloudSync.getUser()) {
      assignedTerritories = [];
      availableTerritories = [];
      renderAssignedMaps();
      renderAvailableMaps();
      return;
    }
    try {
      const [assigned, available] = await Promise.all([
        window.CloudSync.fetchAssignedTerritories(),
        window.CloudSync.fetchAvailableTerritories()
      ]);
      assignedTerritories = assigned;
      availableTerritories = available;
      if (assigned.length === 1) expandedAssignedIds.add(assigned[0].id);
    } catch {
      assignedTerritories = [];
      availableTerritories = [];
    }
    renderAssignedMaps();
    renderAvailableMaps();
  }

  function renderAvailableMaps() {
    els.availCountBadge.textContent = String((availableTerritories || []).length);
    if (!availableTerritories || availableTerritories.length === 0) {
      els.availableMapsList.innerHTML = `
        <div class="empty-state">
          <p>ამჟამად თავისუფალი უბნები არ არის.</p>
          <p class="muted-small" style="margin-top:6px;">როცა ადმინი გამოაჩენს გასაცემ უბანს, აქ გამოჩნდება.</p>
        </div>`;
      return;
    }
    els.availableMapsList.innerHTML = availableTerritories.map(t => {
      const imgs = getTerritoryImages(t);
      const imgsHtml = renderTerritoryGalleryHtml(imgs, 'data-avail-view', t.id);
      const houseCount = (t.houses || []).length;
      const locUrl = t.link
        ? (t.link.startsWith('http') ? t.link : `https://maps.google.com/?q=${encodeURIComponent(t.link)}`)
        : '';
      const locBtn = locUrl
        ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(locUrl)}" target="_blank" rel="noopener">📍 ლოკაცია</a>`
        : '';
      return `
        <div class="map-card terr-available">
          ${imgsHtml}
          <div class="map-card-body">
            <div class="map-card-top">
              <div class="map-card-title">${escapeHtml(formatTerritoryTitle(t))}</div>
              <span class="state-badge running">თავისუფალი (${houseCount} ნომერი)</span>
            </div>
            ${getTerritoryComment(t) ? `<div class="map-card-note">💬 ${escapeHtml(getTerritoryComment(t))}</div>` : ''}
            <div class="map-card-actions">
              ${locBtn}
              <button class="btn btn-sm btn-primary" type="button" data-claim-id="${t.id}">✋ უბნის აღება</button>
            </div>
          </div>
        </div>`;
    }).join('');

    els.availableMapsList.querySelectorAll('[data-avail-view]').forEach(img => {
      img.addEventListener('click', () => {
        const t = availableTerritories.find(x => x.id === img.dataset.availView);
        if (!t) return;
        const imgs = getTerritoryImages(t);
        const idx = parseInt(img.dataset.idx || '0', 10) || 0;
        openImageViewer(formatTerritoryTitle(t), imgs, idx);
      });
    });

    els.availableMapsList.querySelectorAll('[data-claim-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const claimedId = btn.dataset.claimId;
        try {
          await window.CloudSync.claimAvailableTerritory(claimedId, state.profile.name);
          expandedAssignedIds.add(claimedId);
          await loadAssignedTerritories();
          showToast('უბანი აიღეთ! შეგიძლიათ აიღოთ შემდეგიც ან გახსნათ „ჩემი უბნები“ ✓');
        } catch {
          showToast('უბნის აღება ვერ მოხერხდა');
        }
      });
    });
  }

  function renderAssignedMaps() {
    els.myTerrCountBadge.textContent = String((assignedTerritories || []).length);
    if (!assignedTerritories || assignedTerritories.length === 0) {
      els.assignedMapsContainer.classList.add('hidden');
      els.assignedMapsList.innerHTML = '';
      return;
    }
    els.assignedMapsContainer.classList.remove('hidden');
    els.assignedMapsList.innerHTML = assignedTerritories.map(t => {
      const isOpen = expandedAssignedIds.has(t.id);
      const imgs = getTerritoryImages(t);
      const imgsHtml = renderTerritoryGalleryHtml(imgs, 'data-assigned-view', t.id);
      const isCompleted = t.status === 'completed';
      const prog = getTerritoryProgress(t);
      const due = getTerritoryDueLabel(t);
      const terrComment = getTerritoryComment(t);
      const badge = isCompleted
        ? '<span class="state-badge running">დასრულებულია ✓</span>'
        : `<span class="state-badge">${prog.worked}/${prog.total} (${prog.pct}%)</span>`;
      const isDueSoon = Boolean(due && t.status === 'assigned' && due.daysLeft <= 14);
      const dueBoxStyle = isDueSoon
        ? 'margin:6px 0; padding:6px 10px; border-radius:8px; background:rgba(239,68,68,0.12); border:1px solid rgba(239,68,68,0.45); color:#dc2626; font-weight:700; font-size:0.84rem; line-height:1.45;'
        : 'margin:6px 0; padding:6px 10px; border-radius:8px; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.4); color:#059669; font-weight:700; font-size:0.84rem; line-height:1.45;';
      const dueDatesLine = (due && due.assignedDateStr && due.dueDateStr)
        ? `<div>📅 აღება: ${due.assignedDateStr} • ჩაბარება: ${due.dueDateStr}</div>`
        : '';
      const dueHtml = due
        ? `<div style="${dueBoxStyle}">${dueDatesLine}<div>${due.text}</div></div>`
        : '';
      const progressBarHtml = prog.total > 0 ? `
        <div class="terr-progress-wrap">
          <div class="terr-progress-meta">
            <span>დამუშავება</span>
            <span>${prog.worked} / ${prog.total} სახლი (${prog.pct}%)</span>
          </div>
          <div class="terr-progress-bar"><div class="terr-progress-fill" style="width:${prog.pct}%"></div></div>
        </div>` : '';
      const linkBtn = t.link
        ? `<a class="btn btn-sm btn-secondary" href="${escapeHtml(t.link.startsWith('http') ? t.link : 'https://maps.google.com/?q=' + encodeURIComponent(t.link))}" target="_blank" rel="noopener">📍 რუკაზე ნახვა</a>`
        : '';
      const doneBtn = !isCompleted
        ? `<button class="btn btn-sm btn-success" type="button" data-assigned-complete="${t.id}">✓ დავასრულე (ჩაბარება)</button>`
        : '';

      const statusCls = isCompleted ? 'terr-completed' : 'terr-assigned';
      return `
        <div class="map-card ${statusCls}">
          <div class="terr-accordion-head" data-toggle-terr="${t.id}">
            <div style="min-width:0;">
              <div class="map-card-title">${escapeHtml(formatTerritoryTitle(t))}</div>
              ${terrComment ? `<div class="muted-small" style="margin-top:2px; color:var(--primary); font-weight:600;">💬 ${escapeHtml(terrComment)}</div>` : ''}
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
              ${badge}
              <span>${isOpen ? '▴' : '▾'}</span>
            </div>
          </div>
          <div class="terr-accordion-body ${isOpen ? '' : 'hidden'}">
            ${imgsHtml}
            <div class="map-card-body">
              ${t.note ? `<div class="map-card-note">${escapeHtml(t.note)}</div>` : ''}
              ${dueHtml}
              ${progressBarHtml}
              <div class="map-card-actions">
                ${linkBtn}
                <button class="btn btn-sm btn-secondary" type="button" data-terr-comment="${t.id}">💬 კომენტარი</button>
                ${doneBtn}
              </div>
              ${renderHousesSection(t)}
            </div>
          </div>
        </div>`;
    }).join('');

    els.assignedMapsList.querySelectorAll('[data-toggle-terr]').forEach(head => {
      head.addEventListener('click', () => {
        const id = head.dataset.toggleTerr;
        if (expandedAssignedIds.has(id)) expandedAssignedIds.delete(id);
        else expandedAssignedIds.add(id);
        renderAssignedMaps();
      });
    });

    els.assignedMapsList.querySelectorAll('[data-add-houses-id]').forEach(el => {
      el.addEventListener('click', () => openAddHousesModal(el.dataset.addHousesId));
    });

    els.assignedMapsList.querySelectorAll('[data-house-id]').forEach(el => {
      el.addEventListener('click', () => openHouseActionModal(el.dataset.mapId, el.dataset.houseId));
    });

    els.assignedMapsList.querySelectorAll('[data-assigned-view]').forEach(img => {
      img.addEventListener('click', () => {
        const t = assignedTerritories.find(x => x.id === img.dataset.assignedView);
        if (!t) return;
        const imgs = getTerritoryImages(t);
        const idx = parseInt(img.dataset.idx || '0', 10) || 0;
        openImageViewer(formatTerritoryTitle(t), imgs, idx);
      });
    });

    els.assignedMapsList.querySelectorAll('[data-terr-comment]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const t = assignedTerritories.find(x => x.id === btn.dataset.terrComment);
        if (!t) return;
        const current = getTerritoryComment(t);
        const next = prompt('უბნის ზოგადი კომენტარი:', current);
        if (next === null) return;
        const cleaned = next.trim();
        const houses = (t.houses || []).filter(h => !h.isTerrComment);
        if (cleaned) {
          houses.unshift({ id: '__terr_comment__', isTerrComment: true, num: '', status: '', name: '', note: cleaned, geo: '' });
        }
        try {
          await window.CloudSync.updateAssignedTerritoryHouses(t.id, houses);
          t.houses = houses;
          renderAssignedMaps();
          showToast(cleaned ? 'კომენტარი შენახულია 💬' : 'კომენტარი წაიშალა');
        } catch {
          showToast('შენახვა ვერ მოხერხდა');
        }
      });
    });

    els.assignedMapsList.querySelectorAll('[data-assigned-complete]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await window.CloudSync.markAssignedTerritoryCompleted(btn.dataset.assignedComplete);
          await loadAssignedTerritories();
          showToast('უბანი მონიშნულია დასრულებულად ✓');
        } catch {
          showToast('განახლება ვერ მოხერხდა');
        }
      });
    });
  }

  // Admin Territories (Create, Assign, Return)
  let adminPendingImages = [];

  function renderAdminTerrImagesUI() {
    if (els.adminTerrImagesStatus) {
      els.adminTerrImagesStatus.textContent = adminPendingImages.length > 0
        ? `ჩაჯდა ${adminPendingImages.length} სურათი ✓`
        : '';
    }
    if (!els.adminTerrImagesPreview) return;
    if (adminPendingImages.length === 0) {
      els.adminTerrImagesPreview.classList.add('hidden');
      els.adminTerrImagesPreview.innerHTML = '';
      return;
    }
    els.adminTerrImagesPreview.classList.remove('hidden');
    els.adminTerrImagesPreview.innerHTML = adminPendingImages.map((src, i) => `
      <div class="admin-img-thumb-wrap">
        <img src="${src}" alt="სურათი ${i + 1}">
        <button class="admin-img-remove" type="button" data-remove-terr-img="${i}">✕</button>
      </div>
    `).join('');

    els.adminTerrImagesPreview.querySelectorAll('[data-remove-terr-img]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.removeTerrImg, 10);
        adminPendingImages.splice(idx, 1);
        renderAdminTerrImagesUI();
      });
    });
  }

  if (els.adminTerrImagesInput) {
    els.adminTerrImagesInput.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      try {
        for (const file of files) {
          if (adminPendingImages.length >= 6) {
            showToast('მაქსიმუმ 6 სურათი შეიძლება');
            break;
          }
          const compressed = await compressMapImage(file);
          adminPendingImages.push(compressed);
        }
        renderAdminTerrImagesUI();
        showToast(`სურათები ჩაჯდა (${adminPendingImages.length}) ✓`);
      } catch {
        showToast('ფოტოს ჩატვირთვა ვერ მოხერხდა');
      }
      e.target.value = '';
    });
  }

  function resetAdminTerritoryForm() {
    els.adminTerrEditId.value = '';
    els.adminTerrNumberInput.value = '';
    if (els.adminTerrAreaInput) els.adminTerrAreaInput.value = '';
    els.adminTerrTitleInput.value = '';
    if (els.adminTerrHousesFrom) els.adminTerrHousesFrom.value = '';
    if (els.adminTerrHousesTo) els.adminTerrHousesTo.value = '';
    if (els.adminTerrHousesFilter) els.adminTerrHousesFilter.value = 'all';
    if (els.adminTerrHousesWholeChk) els.adminTerrHousesWholeChk.checked = true;
    if (els.adminTerrExtraRangesWrap) els.adminTerrExtraRangesWrap.innerHTML = '';
    els.adminTerrLinkInput.value = '';
    els.adminTerrAssignSelect.value = '';
    els.adminTerrVisibleCheckbox.checked = true;
    adminPendingImages = [];
    renderAdminTerrImagesUI();
    els.adminTerrCancelEditBtn.classList.add('hidden');
    els.adminTerrSubmitBtn.textContent = '📤 უბნის შექმნა, შენახვა, გაგზავნა';
    if (els.adminTerrFormHeading) els.adminTerrFormHeading.textContent = '➕ უბნის შექმნა, შენახვა, გაგზავნა';
    if (els.adminTerritoryForm) els.adminTerritoryForm.classList.remove('editing');
  }

  els.adminTerrCancelEditBtn.addEventListener('click', resetAdminTerritoryForm);

  els.adminTerrGpsBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      showToast('GPS არ არის მხარდაჭერილი');
      return;
    }
    showToast('მდებარეობის განსაზღვრა...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        els.adminTerrLinkInput.value = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
        showToast('ლოკაცია ჩაიწერა 📍');
      },
      () => showToast('GPS ვერ ჩაირთო — ჩასვით ბმული ხელით'),
      { enableHighAccuracy: true, timeout: 6000 }
    );
  });

  els.adminTerritoryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editId = els.adminTerrEditId.value;
    const number = els.adminTerrNumberInput.value.trim();
    const title = els.adminTerrTitleInput.value.trim();
    if (!title) return;
    const sel = els.adminTerrAssignSelect;
    const uid = sel.value;
    const uName = uid ? (sel.options[sel.selectedIndex].dataset.name || '') : '';

    const fromVal = els.adminTerrHousesFrom ? parseInt(els.adminTerrHousesFrom.value, 10) : NaN;
    const toVal = els.adminTerrHousesTo ? parseInt(els.adminTerrHousesTo.value, 10) : NaN;
    const filter = els.adminTerrHousesFilter ? els.adminTerrHousesFilter.value : 'all';
    let generatedHouses = buildHouseRange(fromVal, toVal, filter);
    if (els.adminTerrExtraRangesWrap) {
      els.adminTerrExtraRangesWrap.querySelectorAll('.terr-extra-range-row').forEach(row => {
        const rf = parseInt(row.querySelector('.terr-rf')?.value || '', 10);
        const rt = parseInt(row.querySelector('.terr-rt')?.value || '', 10);
        const rflt = row.querySelector('.terr-rflt')?.value || 'all';
        const extra = buildHouseRange(rf, rt, rflt);
        if (extra.length > 0) generatedHouses = [...generatedHouses, ...extra];
      });
    }

    try {
      const payload = {
        number,
        title,
        frontImage: adminPendingImages.length <= 1 ? (adminPendingImages[0] || '') : JSON.stringify(adminPendingImages),
        backImage: '',
        link: els.adminTerrLinkInput.value.trim(),
        note: els.adminTerrAreaInput ? els.adminTerrAreaInput.value.trim() : '',
        assignedToUid: uid,
        assignedToName: uName,
        visibleToPublishers: els.adminTerrVisibleCheckbox.checked,
        status: uid ? 'assigned' : 'available'
      };
      if (generatedHouses.length > 0) {
        const existing = editId ? (adminTerritoriesCache.find(x => x.id === editId)?.houses || []) : [];
        payload.houses = [...existing, ...generatedHouses];
      }
      if (uid && typeof firebase !== 'undefined' && firebase.firestore) {
        const prev = editId ? adminTerritoriesCache.find(x => x.id === editId) : null;
        if (!prev || prev.assignedToUid !== uid) {
          payload.assignedAt = firebase.firestore.FieldValue.serverTimestamp();
        }
      }
      await window.CloudSync.saveTerritory(payload, editId || null);
      resetAdminTerritoryForm();
      await loadAdminTerritories();
      await loadAssignedTerritories();
      showToast(editId ? 'უბანი განახლდა ✓' : (uid ? `უბანი გაიგზავნა (${uName}) 📤` : 'უბანი შენახულია 🗺️'));
    } catch (err) {
      console.error('saveTerritory failed:', err);
      showToast('შენახვა ვერ მოხერხდა' + (err && err.code ? ` (${err.code})` : ''));
    }
  });

  function getTerritoryImages(t) {
    if (!t) return [];
    if (Array.isArray(t.images) && t.images.length > 0) return t.images.filter(Boolean);
    const out = [];
    if (t.frontImage) {
      if (typeof t.frontImage === 'string' && t.frontImage.trim().startsWith('[')) {
        try {
          const arr = JSON.parse(t.frontImage);
          if (Array.isArray(arr)) out.push(...arr.filter(Boolean));
        } catch {
          out.push(t.frontImage);
        }
      } else {
        out.push(t.frontImage);
      }
    }
    if (t.backImage && !out.includes(t.backImage)) out.push(t.backImage);
    return out;
  }

  function renderTerritoryGalleryHtml(imgs, attrName, terrId) {
    if (!imgs || imgs.length === 0) return '';
    const twoUpCls = imgs.length === 2 ? 'two-up' : '';
    const slides = imgs.map((src, i) => `
      <div class="map-gallery-slide ${twoUpCls}">
        <span class="map-thumb-label">${i + 1}/${imgs.length}</span>
        <img class="map-thumb" src="${src}" ${attrName}="${terrId}" data-idx="${i}">
      </div>`).join('');
    return `<div class="map-gallery-scroll">${slides}</div>`;
  }

  function getTerritoryDueLabel(t) {
    if (!t) return null;
    if (t.status === 'assigned') {
      const raw = t.assignedAt || t.updatedAt;
      if (!raw) return null;
      const start = typeof raw.toDate === 'function' ? raw.toDate() : new Date(raw);
      if (isNaN(start.getTime())) return null;
      const due = new Date(start.getTime());
      due.setMonth(due.getMonth() + 4);
      const assignedDateStr = formatShortDateKa(start.getTime());
      const dueDateStr = formatShortDateKa(due.getTime());
      const daysLeft = Math.ceil((due.getTime() - Date.now()) / 86400000);
      if (daysLeft < 0) return { daysLeft, assignedDateStr, dueDateStr, text: `⚠️ ვადა გადაცილებულია (${Math.abs(daysLeft)} დღე)` };
      if (daysLeft === 0) return { daysLeft, assignedDateStr, dueDateStr, text: '⏳ დღესაა ჩაბარების ბოლო დღე' };
      return { daysLeft, assignedDateStr, dueDateStr, text: `⏳ ჩაბარებამდე დარჩა ${daysLeft} დღე` };
    }
    if (t.status === 'completed') {
      return null;
    }
    return null;
  }

  function getTerritoryComment(t) {
    const rec = Array.isArray(t && t.houses) ? t.houses.find(h => h.isTerrComment) : null;
    return rec && rec.note ? rec.note : '';
  }

  function getTerritoryProgress(t) {
    const houses = Array.isArray(t && t.houses) ? t.houses.filter(h => !h.isTerrComment) : [];
    const total = houses.length;
    const worked = houses.filter(h => Boolean(h.status)).length;
    const pct = total > 0 ? Math.round((worked / total) * 100) : 0;
    return { total, worked, pct };
  }

  function formatTerritoryTitle(t) {
    return t.number ? `№ ${t.number} — ${t.title}` : t.title;
  }

  let adminTerritoriesCache = [];
  let adminTerrFilter = 'available'; // 'available' | 'assigned' | 'completed'

  document.querySelectorAll('[data-admin-terr-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminTerrFilter = btn.dataset.adminTerrFilter || 'available';
      if (els.adminTerrSearchInput) els.adminTerrSearchInput.value = '';
      document.querySelectorAll('[data-admin-terr-filter]').forEach(b => b.classList.toggle('active', b === btn));
      renderAdminTerritoriesList();
    });
  });

  async function loadAdminTerritories() {
    const list = await window.CloudSync.fetchAllTerritories();
    let autoMoved = 0;
    for (const t of list) {
      if (t.status === 'completed') {
        const due = getTerritoryDueLabel(t);
        if (due && due.daysLeft <= 0) {
          const payload = {
            assignedToUid: '',
            assignedToName: '',
            status: 'available',
            visibleToPublishers: true
          };
          if (typeof firebase !== 'undefined' && firebase.firestore) {
            payload.assignedAt = firebase.firestore.FieldValue.delete();
          }
          try {
            await window.CloudSync.saveTerritory(payload, t.id);
            t.status = 'available';
            t.assignedToUid = '';
            t.assignedToName = '';
            t.visibleToPublishers = true;
            autoMoved++;
          } catch {}
        }
      }
    }
    adminTerritoriesCache = list;
    renderAdminTerritoriesList();
    if (autoMoved > 0) {
      showToast(`${autoMoved} უბანი (6 თვის შემდეგ) ავტომატურად გადავიდა ასაღებში 🟢`);
    }
  }

  function getTerrMs(val) {
    if (!val) return 0;
    if (typeof val.toMillis === 'function') return val.toMillis();
    const ms = new Date(val).getTime();
    return Number.isFinite(ms) ? ms : 0;
  }

  function formatShortDateKa(ms) {
    if (!ms || !Number.isFinite(ms)) return '—';
    const d = new Date(ms);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = String(d.getFullYear()).slice(-2);
    return `${dd}.${mm}.${yy}`;
  }

  function isTerritoryOverdue(t) {
    if (!t || t.status !== 'assigned') return false;
    const ms = getTerrMs(t.assignedAt);
    if (!ms) return false;
    return (Date.now() - ms) >= (90 * 24 * 60 * 60 * 1000);
  }

  function appendTerrHistoryEntry(t, statusLabel) {
    const prev = Array.isArray(t.history) ? t.history.slice(0, 19) : [];
    const entry = {
      name: String(t.assignedToName || '').trim(),
      assignedAt: getTerrMs(t.assignedAt) || 0,
      completedAt: Date.now(),
      status: statusLabel || 'completed'
    };
    return [entry, ...prev];
  }

  function csvEscapeTerr(v) {
    const s = String(v == null ? '' : v);
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  if (els.adminTerrExportCsvBtn) {
    els.adminTerrExportCsvBtn.addEventListener('click', () => {
      const all = (adminTerritoriesCache || []).slice().sort((a, b) =>
        (parseInt(a.number, 10) || 9999) - (parseInt(b.number, 10) || 9999)
      );
      if (!all.length) {
        showToast('უბნები არ არის');
        return;
      }
      const header = ['№', 'უბანი', 'სტატუსი', 'მაუწყებელი', 'აიღო', 'ვადა (4 თვე)', 'სახლები (დამუშ./სულ)', '%', 'შენიშვნა'];
      const rows = all.map(t => {
        const aMs = getTerrMs(t.assignedAt);
        const dueMs = aMs ? aMs + (120 * 24 * 60 * 60 * 1000) : 0;
        const prog = getTerritoryProgress(t);
        const st = t.status === 'assigned'
          ? (isTerritoryOverdue(t) ? 'ვადაგასული' : 'გაცემული')
          : (t.status === 'completed' ? 'დასრულებული' : 'ასაღები');
        return [
          t.number || '',
          t.title || '',
          st,
          t.assignedToName || '',
          t.status === 'assigned' && aMs ? formatShortDateKa(aMs) : '',
          t.status === 'assigned' && dueMs ? formatShortDateKa(dueMs) : '',
          `${prog.worked}/${prog.total}`,
          `${prog.pct}%`,
          t.note || ''
        ].map(csvEscapeTerr).join(',');
      });
      const csv = '\uFEFF' + [header.map(csvEscapeTerr).join(','), ...rows].join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ubnebi-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Excel (CSV) ჩამოიტვირთა ✓');
    });
  }

  if (els.adminTerrPrintBtn) {
    els.adminTerrPrintBtn.addEventListener('click', () => {
      const all = (adminTerritoriesCache || []).slice().sort((a, b) =>
        (parseInt(a.number, 10) || 9999) - (parseInt(b.number, 10) || 9999)
      );
      if (!all.length) {
        showToast('უბნები არ არის');
        return;
      }
      const rowsHtml = all.map(t => {
        const aMs = getTerrMs(t.assignedAt);
        const dueMs = aMs ? aMs + (120 * 24 * 60 * 60 * 1000) : 0;
        const prog = getTerritoryProgress(t);
        const st = t.status === 'assigned'
          ? (isTerritoryOverdue(t) ? '⏰ ვადაგასული' : 'გაცემული')
          : (t.status === 'completed' ? 'დასრულებული' : 'ასაღები');
        return `<tr>
          <td>${escapeHtml(t.number || '')}</td>
          <td>${escapeHtml(t.title || '')}</td>
          <td>${escapeHtml(st)}</td>
          <td>${escapeHtml(t.assignedToName || '')}</td>
          <td>${t.status === 'assigned' && aMs ? formatShortDateKa(aMs) : ''}</td>
          <td>${t.status === 'assigned' && dueMs ? formatShortDateKa(dueMs) : ''}</td>
          <td>${prog.worked}/${prog.total} (${prog.pct}%)</td>
        </tr>`;
      }).join('');
      const w = window.open('', '_blank');
      if (!w) { showToast('Popup დაიბლოკა ბრაუზერში'); return; }
      w.document.write(`<!doctype html><html lang="ka"><head><meta charset="utf-8"><title>უბნების სია (S-13)</title>
        <style>body{font-family:sans-serif;padding:16px}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border:1px solid #999;padding:6px;text-align:left}th{background:#eee}</style>
        </head><body><h2>უბნების სია — ${escapeHtml(state.congName || '')} (${formatShortDateKa(Date.now())})</h2>
        <table><thead><tr><th>№</th><th>უბანი</th><th>სტატუსი</th><th>მაუწყებელი</th><th>აიღო</th><th>ვადა</th><th>პროგრესი</th></tr></thead>
        <tbody>${rowsHtml}</tbody></table></body></html>`);
      w.document.close();
      setTimeout(() => w.print(), 300);
    });
  }

  if (els.quickOpenTerrAdminBtn) {
    els.quickOpenTerrAdminBtn.addEventListener('click', () => {
      if (!window.CloudSync || !window.CloudSync.hasAdminPerm('territories')) return;
      if (els.adminModal) els.adminModal.classList.remove('hidden');
      const terrTabBtn = document.querySelector('[data-admin-tab="admin-tab-territories"]');
      if (terrTabBtn) terrTabBtn.click();
    });
  }
  if (els.terrAdminQuickPanel) {
    els.terrAdminQuickPanel.querySelectorAll('[data-qterr-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!window.CloudSync || !window.CloudSync.hasAdminPerm('territories')) return;
        const flt = btn.dataset.qterrFilter || 'available';
        adminTerrFilter = flt;
        if (els.adminTerrSearchInput) els.adminTerrSearchInput.value = '';
        if (els.adminModal) els.adminModal.classList.remove('hidden');
        const terrTabBtn = document.querySelector('[data-admin-tab="admin-tab-territories"]');
        if (terrTabBtn) terrTabBtn.click();
        document.querySelectorAll('[data-admin-terr-filter]').forEach(b => {
          b.classList.toggle('active', b.dataset.adminTerrFilter === flt);
        });
        renderAdminTerritoriesList();
        loadAdminTerritories().catch(() => {});
      });
    });
  }
  if (els.qTerrExcelBtn && els.adminTerrExportCsvBtn) {
    els.qTerrExcelBtn.addEventListener('click', () => els.adminTerrExportCsvBtn.click());
  }
  if (els.qTerrPrintBtn && els.adminTerrPrintBtn) {
    els.qTerrPrintBtn.addEventListener('click', () => els.adminTerrPrintBtn.click());
  }
  if (els.qTerrRefreshBtn) {
    els.qTerrRefreshBtn.addEventListener('click', () => loadAdminTerritories().catch(() => {}));
  }

  if (els.adminTerrAddRangeBtn && els.adminTerrExtraRangesWrap) {
    els.adminTerrAddRangeBtn.addEventListener('click', () => {
      const row = document.createElement('div');
      row.className = 'terr-extra-range-row';
      row.style.cssText = 'display:grid; grid-template-columns: 1fr 1fr 1.3fr auto; gap:6px; align-items:center;';
      row.innerHTML = `
        <input class="terr-rf" type="number" min="1" placeholder="საიდან">
        <input class="terr-rt" type="number" min="1" placeholder="სადამდე">
        <select class="terr-rflt">
          <option value="all">მთლიანად (მიყოლებით)</option>
          <option value="odd">კენტები</option>
          <option value="even">ლუწები</option>
        </select>
        <button class="btn btn-sm btn-danger terr-rdel" type="button" title="წაშლა">✕</button>`;
      row.querySelector('.terr-rdel').addEventListener('click', () => row.remove());
      els.adminTerrExtraRangesWrap.appendChild(row);
    });
  }

  if (els.adminTerrHousesWholeChk && els.adminTerrHousesFilter) {
    els.adminTerrHousesWholeChk.addEventListener('change', () => {
      if (els.adminTerrHousesWholeChk.checked) els.adminTerrHousesFilter.value = 'all';
    });
    els.adminTerrHousesFilter.addEventListener('change', () => {
      els.adminTerrHousesWholeChk.checked = els.adminTerrHousesFilter.value === 'all';
    });
  }

  if (els.adminTerrSearchInput) {
    els.adminTerrSearchInput.addEventListener('input', () => renderAdminTerritoriesList());
  }

  function renderAdminTerritoriesList() {
    const all = adminTerritoriesCache || [];
    const availCnt = all.filter(t => t.status !== 'assigned' && t.status !== 'completed').length;
    const assignCnt = all.filter(t => t.status === 'assigned').length;
    const overdueCnt = all.filter(t => isTerritoryOverdue(t)).length;
    const doneCnt = all.filter(t => t.status === 'completed').length;

    if (els.adminTerrAvailCnt) els.adminTerrAvailCnt.textContent = String(availCnt);
    if (els.adminTerrAssignCnt) els.adminTerrAssignCnt.textContent = String(assignCnt);
    if (els.adminTerrOverdueCnt) els.adminTerrOverdueCnt.textContent = String(overdueCnt);
    if (els.adminTerrDoneCnt) els.adminTerrDoneCnt.textContent = String(doneCnt);
    if (els.qTerrAvailCnt) els.qTerrAvailCnt.textContent = String(availCnt);
    if (els.qTerrAssignCnt) els.qTerrAssignCnt.textContent = String(assignCnt);
    if (els.qTerrOverdueCnt) els.qTerrOverdueCnt.textContent = String(overdueCnt);
    if (els.qTerrDoneCnt) els.qTerrDoneCnt.textContent = String(doneCnt);

    const q = (els.adminTerrSearchInput ? els.adminTerrSearchInput.value : '').trim().toLowerCase();
    const list = all.filter(t => {
      if (q) {
        const hay = `${t.number || ''} ${t.title || ''} ${t.assignedToName || ''} ${t.note || ''}`.toLowerCase();
        return hay.includes(q);
      }
      if (adminTerrFilter === 'assigned') return t.status === 'assigned';
      if (adminTerrFilter === 'overdue') return isTerritoryOverdue(t);
      if (adminTerrFilter === 'completed') return t.status === 'completed';
      return t.status !== 'assigned' && t.status !== 'completed';
    });

    if (list.length === 0) {
      if (q) {
        els.adminTerritoriesList.innerHTML = `<p class="muted-small">„${escapeHtml(q)}“ — უბანი არ მოიძებნა.</p>`;
        return;
      }
      const emptyLabels = {
        available: 'ასაღები უბნები ჯერ არ არის.',
        assigned: 'გაცემული უბნები ჯერ არ არის.',
        overdue: 'ვადაგასული უბნები არ არის 🎉',
        completed: 'დასრულებული უბნები ჯერ არ არის.'
      };
      els.adminTerritoriesList.innerHTML = `<p class="muted-small">${emptyLabels[adminTerrFilter]}</p>`;
      return;
    }

    els.adminTerritoriesList.innerHTML = list.map(t => {
      let statusTxt = '🟢 თავისუფალი';
      if (t.status === 'assigned') statusTxt = `🔵 გაცემულია: ${escapeHtml(t.assignedToName || '')}`;
      if (t.status === 'completed') statusTxt = `✅ დასრულებულია: ${escapeHtml(t.assignedToName || '')}`;
      const due = getTerritoryDueLabel(t);
      const dueSub = due ? ` • <span style="font-weight:700; color:${due.daysLeft <= 7 ? 'var(--danger)' : 'var(--primary)'};">${due.text}</span>` : '';
      let overdueBadge = '';
      if (t.status === 'assigned' && t.assignedAt) {
        const ms = t.assignedAt.toMillis ? t.assignedAt.toMillis() : new Date(t.assignedAt).getTime();
        if (Number.isFinite(ms) && ms > 0) {
          const monthsHeld = Math.floor((Date.now() - ms) / (1000 * 60 * 60 * 24 * 30.44));
          if (monthsHeld >= 4) {
            overdueBadge = ` <span class="fg-overdue-badge danger">⏰ ${monthsHeld} თვეა</span>`;
          } else if (monthsHeld >= 3) {
            overdueBadge = ` <span class="fg-overdue-badge warn">⏰ ${monthsHeld} თვეა</span>`;
          }
        }
      }

      const isVisible = t.visibleToPublishers !== false;
      const imgCnt = getTerritoryImages(t).length;
      const visBtn = `<button class="btn btn-sm btn-secondary" type="button" data-terr-vis="${t.id}" data-vis="${isVisible}">${isVisible ? '👁️ ჩანს' : '🙈 დამალულია'}</button>`;
      const housesBtn = `<button class="btn btn-sm btn-secondary" type="button" data-terr-houses="${t.id}">🏠 ${(t.houses || []).length}</button>`;
      const editBtn = `<button class="btn btn-sm btn-secondary" type="button" data-terr-edit="${t.id}">✏️ შეცვლა${imgCnt ? ` (${imgCnt} 🖼️)` : ''}</button>`;

      let actionBtn = `<button class="btn btn-sm btn-primary" type="button" data-terr-assign="${t.id}">📤 გაცემა</button>`;
      let remindBtnsHtml = '';
      if (t.status === 'assigned') {
        actionBtn = `<button class="btn btn-sm btn-success" type="button" data-terr-complete="${t.id}">✅ ჩაბარება</button>
          <button class="btn btn-sm btn-primary" type="button" data-terr-assign="${t.id}" title="უბნის გადაცემა სხვა Gmail-ზე პროგრესის შენარჩუნებით">🔄 გადაცემა</button>`;
        const rMsg = `გამარჯობა${t.assignedToName ? ', ' + t.assignedToName : ''}! შეგახსენებთ უბნის (${formatTerritoryTitle(t)}) მუშაობის/ჩაბარების შესახებ 🙏`;
        const rEnc = encodeURIComponent(rMsg);
        remindBtnsHtml = `
          <a class="terr-coord-app wa" href="https://wa.me/?text=${rEnc}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="terr-coord-app viber" href="viber://forward?text=${rEnc}">Viber</a>`;
      } else if (t.status === 'completed') {
        actionBtn = `<button class="btn btn-sm btn-secondary" type="button" data-terr-return="${t.id}">🟢 ასაღებში გადატანა</button>`;
      }

      const prog = getTerritoryProgress(t);
      const progHtml = prog.total > 0 ? `
        <div class="terr-progress-wrap" style="margin-top:4px;">
          <div class="terr-progress-meta">
            <span>${prog.worked}/${prog.total} სახლი</span>
            <span>${prog.pct}%</span>
          </div>
          <div class="terr-progress-bar"><div class="terr-progress-fill" style="width:${prog.pct}%"></div></div>
        </div>` : '';

      const rowStatusCls = t.status === 'assigned'
        ? 'terr-assigned'
        : (t.status === 'completed' ? 'terr-completed' : 'terr-available');

      const terrComment = getTerritoryComment(t);
      const commentSub = terrComment ? `<div class="admin-row-sub" style="color:var(--primary);">💬 ${escapeHtml(terrComment)}</div>` : '';

      const aMsDate = t.status === 'assigned' ? getTerrMs(t.assignedAt) : 0;
      const dueMsDate = aMsDate ? aMsDate + (120 * 24 * 60 * 60 * 1000) : 0;
      const exactDatesHtml = aMsDate
        ? `<div class="admin-row-sub">📅 აიღო: <strong>${formatShortDateKa(aMsDate)}</strong> • ვადა: <strong>${formatShortDateKa(dueMsDate)}</strong></div>`
        : '';
      const histArr = Array.isArray(t.history) ? t.history : [];
      const historyHtml = histArr.length > 0
        ? `<details style="margin-top:4px; font-size:0.8rem;" onclick="event.stopPropagation();">
             <summary style="cursor:pointer; color:var(--muted);">📜 ისტორია (${histArr.length})</summary>
             <div style="padding:4px 0 0 8px;">${histArr.slice(0, 8).map(h =>
               `<div>• ${escapeHtml(h.name || '—')}: ${h.assignedAt ? formatShortDateKa(h.assignedAt) : '—'} → ${h.completedAt ? formatShortDateKa(h.completedAt) : '—'}</div>`
             ).join('')}</div>
           </details>`
        : '';

      return `
        <div class="admin-row ${rowStatusCls}">
          <div style="width:100%; min-width:0; cursor:pointer;" data-terr-edit="${t.id}">
            <div class="admin-row-title">${escapeHtml(formatTerritoryTitle(t))}${overdueBadge}</div>
            <div class="admin-row-sub">${t.note ? `🏘️ ${escapeHtml(t.note)} • ` : ''}${statusTxt}${dueSub}</div>
            ${exactDatesHtml}
            ${commentSub}
            ${progHtml}
            ${historyHtml}
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-start;">
            ${housesBtn}
            ${editBtn}
            ${visBtn}
            ${remindBtnsHtml}
            ${actionBtn}
            <button class="btn btn-sm btn-danger" type="button" data-terr-del="${t.id}">🗑️</button>
          </div>
        </div>`;
    }).join('');

    els.adminTerritoriesList.querySelectorAll('[data-terr-edit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = adminTerritoriesCache.find(x => x.id === btn.dataset.terrEdit);
        if (!t) return;
        els.adminTerrEditId.value = t.id;
        els.adminTerrNumberInput.value = t.number || '';
        if (els.adminTerrAreaInput) els.adminTerrAreaInput.value = t.note || '';
        els.adminTerrTitleInput.value = t.title || '';
        els.adminTerrLinkInput.value = t.link || '';
        els.adminTerrAssignSelect.value = t.assignedToUid || '';
        els.adminTerrVisibleCheckbox.checked = t.visibleToPublishers !== false;
        adminPendingImages = getTerritoryImages(t);
        renderAdminTerrImagesUI();
        els.adminTerrCancelEditBtn.classList.remove('hidden');
        els.adminTerrSubmitBtn.textContent = '💾 ცვლილებების შენახვა';
        if (els.adminTerrFormHeading) els.adminTerrFormHeading.textContent = '✏️ უბნის რედაქტირება';
        if (els.adminTerritoryForm) els.adminTerritoryForm.classList.add('editing');
        els.adminTerritoryForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-houses]').forEach(btn => {
      btn.addEventListener('click', () => openAddHousesModal(btn.dataset.terrHouses));
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-vis]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const nextVis = btn.dataset.vis !== 'true';
        await window.CloudSync.saveTerritory({ visibleToPublishers: nextVis }, btn.dataset.terrVis);
        await loadAdminTerritories();
        await loadAssignedTerritories();
        showToast(nextVis ? 'უბანი გამოჩნდა მაუწყებლებისთვის 👁️' : 'უბანი დაიმალა 🙈');
      });
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-complete]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const target = (adminTerritoriesCache || []).find(x => x.id === btn.dataset.terrComplete);
        const completePayload = {
          assignedToUid: '',
          status: 'completed'
        };
        if (target && target.assignedToName) {
          completePayload.history = appendTerrHistoryEntry(target, 'completed');
        }
        if (typeof firebase !== 'undefined' && firebase.firestore) {
          completePayload.assignedAt = firebase.firestore.FieldValue.delete();
        }
        await window.CloudSync.saveTerritory(completePayload, btn.dataset.terrComplete);
        await loadAdminTerritories();
        await loadAssignedTerritories();
        showToast('უბანი გადავიდა დასრულებულში 🔵');
      });
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-return]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const returnPayload = {
          assignedToUid: '',
          assignedToName: '',
          status: 'available'
        };
        if (typeof firebase !== 'undefined' && firebase.firestore) {
          returnPayload.assignedAt = firebase.firestore.FieldValue.delete();
        }
        await window.CloudSync.saveTerritory(returnPayload, btn.dataset.terrReturn);
        await loadAdminTerritories();
        await loadAssignedTerritories();
        showToast('უბანი დაბრუნდა ასაღებში 🟢');
      });
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-assign]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = adminTerritoriesCache.find(x => x.id === btn.dataset.terrAssign);
        if (t) openAssignTerritoryModal(t);
      });
    });

    els.adminTerritoriesList.querySelectorAll('[data-terr-del]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await window.CloudSync.deleteTerritory(btn.dataset.terrDel);
        await loadAdminTerritories();
        await loadAssignedTerritories();
        showToast('უბანი წაიშალა');
      });
    });
  }

  async function assignTerritoryTo(terrId, uid, uName) {
    const assignPayload = {
      assignedToUid: uid || '',
      assignedToName: uName || 'მაუწყებელი',
      status: 'assigned'
    };
    if (typeof firebase !== 'undefined' && firebase.firestore) {
      assignPayload.assignedAt = firebase.firestore.FieldValue.serverTimestamp();
    }
    await window.CloudSync.saveTerritory(assignPayload, terrId);
    if (els.assignTerritoryModal) els.assignTerritoryModal.classList.add('hidden');
    await loadAdminTerritories();
    await loadAssignedTerritories();
    showToast(`უბანი გაიგზავნა: ${assignPayload.assignedToName} 📤`);
  }

  function openAssignTerritoryModal(t) {
    if (!els.assignTerritoryModal || !t) return;
    els.assignTerrIdInput.value = t.id;
    els.assignTerrManualNameInput.value = '';
    els.assignTerrModalTitle.textContent = `📤 გაცემა: ${formatTerritoryTitle(t)}`;

    const activeUsers = (cachedAdminUsers || []).filter(u => !u.blocked);
    if (activeUsers.length === 0) {
      els.assignPublishersList.innerHTML = '<p class="muted-small">რეგისტრირებული მაუწყებლები ჯერ არ ჩანს.</p>';
    } else {
      els.assignPublishersList.innerHTML = activeUsers.map(u => {
        const uName = (u.profile && u.profile.name) || u.email || u.uid;
        return `
          <div class="admin-row" style="cursor:pointer;" data-pick-pub-uid="${escapeHtml(u.uid)}" data-pick-pub-name="${escapeHtml(uName)}">
            <div>
              <div class="admin-row-title">${escapeHtml(uName)}</div>
              <div class="admin-row-sub">${escapeHtml(u.email || '')}</div>
            </div>
            <span class="btn btn-sm btn-primary">📤 გაცემა</span>
          </div>`;
      }).join('');

      els.assignPublishersList.querySelectorAll('[data-pick-pub-uid]').forEach(row => {
        row.addEventListener('click', async () => {
          try {
            await assignTerritoryTo(t.id, row.dataset.pickPubUid, row.dataset.pickPubName);
          } catch {
            showToast('გაცემა ვერ მოხერხდა');
          }
        });
      });
    }
    els.assignTerritoryModal.classList.remove('hidden');
  }

  if (els.closeAssignTerrModalBtn) {
    els.closeAssignTerrModalBtn.addEventListener('click', () => els.assignTerritoryModal.classList.add('hidden'));
  }
  if (els.assignTerritoryModal) {
    els.assignTerritoryModal.addEventListener('click', (e) => {
      if (e.target === els.assignTerritoryModal) els.assignTerritoryModal.classList.add('hidden');
    });
  }
  if (els.assignTerritoryForm) {
    els.assignTerritoryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const terrId = els.assignTerrIdInput.value;
      const manualName = els.assignTerrManualNameInput.value.trim();
      if (!terrId || !manualName) {
        showToast('ჩაწერეთ მაუწყებლის სახელი');
        return;
      }
      try {
        await assignTerritoryTo(terrId, '', manualName);
      } catch {
        showToast('გაცემა ვერ მოხერხდა');
      }
    });
  }

  function normalizePhoneForApps(rawPhone) {
    let digits = String(rawPhone || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('00')) digits = digits.slice(2);
    if (digits.startsWith('0')) digits = digits.slice(1);
    if (digits.length === 9 && digits.startsWith('5')) {
      digits = '995' + digits;
    }
    return digits;
  }

  // Territory Coordinators (უბნებზე პასუხისმგებელი — 2 ხელით შესაყვანი ნომერი)
  function renderTerritoryCoordinators() {
    const coords = Array.isArray(state.territoryCoordinators) ? state.territoryCoordinators : [];
    const c1 = coords[0] || { name: '', phone: '' };
    const c2 = coords[1] || { name: '', phone: '' };

    if (els.adminTerrCoord1Name && document.activeElement !== els.adminTerrCoord1Name) els.adminTerrCoord1Name.value = c1.name || '';
    if (els.adminTerrCoord1Phone && document.activeElement !== els.adminTerrCoord1Phone) els.adminTerrCoord1Phone.value = c1.phone || '';
    if (els.adminTerrCoord2Name && document.activeElement !== els.adminTerrCoord2Name) els.adminTerrCoord2Name.value = c2.name || '';
    if (els.adminTerrCoord2Phone && document.activeElement !== els.adminTerrCoord2Phone) els.adminTerrCoord2Phone.value = c2.phone || '';

    if (!els.terrCoordinatorsCard || !els.terrCoordinatorsList) return;
    const filled = [
      { idx: 1, name: String(c1.name || '').trim(), phone: String(c1.phone || '').trim() },
      { idx: 2, name: String(c2.name || '').trim(), phone: String(c2.phone || '').trim() }
    ].filter(x => x.phone || x.name);

    if (filled.length === 0) {
      els.terrCoordinatorsCard.classList.add('hidden');
      els.terrCoordinatorsList.innerHTML = '';
      return;
    }

    els.terrCoordinatorsCard.classList.remove('hidden');
    els.terrCoordinatorsList.innerHTML = filled.map(c => {
      const appDigits = normalizePhoneForApps(c.phone);
      const telHref = c.phone ? `tel:${c.phone.replace(/[^\d+]/g, '')}` : '';
      const waHref = appDigits ? `https://wa.me/${appDigits}` : '';
      const viberHref = appDigits ? `viber://chat?number=%2B${appDigits}` : '';
      return `
        <div class="terr-coord-row">
          <div class="terr-coord-info">
            <div class="terr-coord-label">უბნებზე პასუხისმგებელი ${c.idx}</div>
            <div class="terr-coord-name">${escapeHtml(c.name || '—')}</div>
          </div>
          ${c.phone ? `
            <div class="terr-coord-actions">
              <a class="terr-coord-app wa" href="${escapeHtml(waHref)}" target="_blank" rel="noopener" title="WhatsApp">WhatsApp</a>
              <a class="terr-coord-app viber" href="${escapeHtml(viberHref)}" title="Viber">Viber</a>
              <a class="terr-coord-call" href="${escapeHtml(telHref)}" title="დარეკვა">📞 ${escapeHtml(c.phone)}</a>
            </div>` : ''}
        </div>`;
    }).join('');
  }

  if (els.adminSaveTerrCoordsBtn) {
    els.adminSaveTerrCoordsBtn.addEventListener('click', async () => {
      const next = [
        {
          name: String((els.adminTerrCoord1Name && els.adminTerrCoord1Name.value) || '').trim().slice(0, 100),
          phone: String((els.adminTerrCoord1Phone && els.adminTerrCoord1Phone.value) || '').trim().slice(0, 40)
        },
        {
          name: String((els.adminTerrCoord2Name && els.adminTerrCoord2Name.value) || '').trim().slice(0, 100),
          phone: String((els.adminTerrCoord2Phone && els.adminTerrCoord2Phone.value) || '').trim().slice(0, 40)
        }
      ];
      state.territoryCoordinators = next;
      saveState();
      renderTerritoryCoordinators();
      if (window.CloudSync && window.CloudSync.saveSharedCongregation && canEditSharedCong()) {
        try {
          await window.CloudSync.saveSharedCongregation({ territoryCoordinators: next });
          showToast('უბნებზე პასუხისმგებლები შენახულია ✓');
          return;
        } catch (err) {
          console.warn('save territoryCoordinators failed:', err);
        }
      }
      showToast('ლოკალურად შენახულია ✓');
    });
  }
  renderTerritoryCoordinators();

  els.adminRefreshTerrBtn.addEventListener('click', loadAdminTerritories);

  // Congregation Messaging & Groups ("მისწერე")
  let chatDirectoryCache = [];
  let chatGroupsCache = [];
  let activeChatId = null;
  let activeChatMeta = null;
  let activeChatUnsub = null;

  function setCongViewMode(mode) {
    if (!els.congInfoPanel || !els.congChatPanel) return;
    const isChat = mode === 'chat';
    els.showCongInfoBtn.classList.toggle('active', !isChat);
    els.showCongChatBtn.classList.toggle('active', isChat);
    els.congInfoPanel.classList.toggle('hidden', isChat);
    els.congChatPanel.classList.toggle('hidden', !isChat);
    if (isChat) loadChatHub();
  }

  if (els.showCongInfoBtn) els.showCongInfoBtn.addEventListener('click', () => setCongViewMode('info'));
  if (els.showCongChatBtn) els.showCongChatBtn.addEventListener('click', () => setCongViewMode('chat'));

  async function loadChatHub() {
    if (!window.CloudSync || !window.CloudSync.getUser()) {
      if (els.chatDirectoryList) {
        els.chatDirectoryList.innerHTML = '<p class="muted-small">მიწერ-მოწერისთვის შედით Google-ით (პარამეტრებში).</p>';
      }
      if (els.chatGroupsList) els.chatGroupsList.innerHTML = '';
      return;
    }
    try {
      const [dir, groups] = await Promise.all([
        window.CloudSync.fetchDirectory(),
        window.CloudSync.fetchMyGroups()
      ]);
      chatDirectoryCache = dir || [];
      chatGroupsCache = groups || [];
      renderChatHub();
    } catch {
      // Offline or rules fallback
    }
  }

  function renderChatHub() {
    const me = window.CloudSync ? window.CloudSync.getUser() : null;
    const myUid = me ? me.uid : '';
    const others = (chatDirectoryCache || []).filter(u => u.uid !== myUid);

    if (els.chatMembersBadge) {
      els.chatMembersBadge.textContent = String(others.length);
    }

    if (els.chatGroupsList) {
      if (!chatGroupsCache.length) {
        els.chatGroupsList.innerHTML = '<p class="muted-small">ჯგუფები ჯერ არ არის. დააჭირე „+ ჯგუფი“-ს.</p>';
      } else {
        els.chatGroupsList.innerHTML = chatGroupsCache.map(g => {
          const isMuted = isChatMuted(`grp_${g.id}`);
          return `
          <div class="admin-row">
            <div style="flex:1; min-width:0; cursor:pointer;" data-open-group="${escapeHtml(g.id)}">
              <div class="admin-row-title">👥 ${escapeHtml(g.name)} ${isMuted ? '🔇' : ''}</div>
              <div class="admin-row-sub">${(g.memberUids || []).length} წევრი</div>
            </div>
            <div style="display:flex; gap:6px;">
              <button class="btn btn-sm btn-secondary" type="button" data-edit-group="${escapeHtml(g.id)}">⚙️</button>
              <button class="btn btn-sm btn-primary" type="button" data-open-group="${escapeHtml(g.id)}">💬 გახსნა</button>
            </div>
          </div>`;
        }).join('');

        els.chatGroupsList.querySelectorAll('[data-open-group]').forEach(el => {
          el.addEventListener('click', () => {
            const g = chatGroupsCache.find(x => x.id === el.dataset.openGroup);
            if (!g) return;
            openChatModal(`grp_${g.id}`, {
              type: 'group',
              groupId: g.id,
              participants: g.memberUids || [myUid],
              title: `👥 ${g.name}`,
              sub: `${(g.memberUids || []).length} წევრი`
            });
          });
        });

        els.chatGroupsList.querySelectorAll('[data-edit-group]').forEach(btn => {
          btn.addEventListener('click', () => openGroupModal(btn.dataset.editGroup));
        });
      }
    }

    if (els.chatDirectoryList) {
      const q = (els.chatMemberSearch ? els.chatMemberSearch.value : '').trim().toLowerCase();
      const filtered = q
        ? others.filter(u => (u.name || u.email || '').toLowerCase().includes(q))
        : others;

      if (filtered.length === 0) {
        els.chatDirectoryList.innerHTML = '<p class="muted-small">რეგისტრირებული წევრები ვერ მოიძებნა.</p>';
      } else {
        els.chatDirectoryList.innerHTML = filtered.map(u => {
          const uName = u.name || u.email || u.uid;
          const dmId = myUid ? [myUid, u.uid].sort().join('__') : '';
          const isMuted = dmId && isChatMuted(dmId);
          return `
            <div class="admin-row">
              <div style="min-width:0;">
                <div class="admin-row-title">${escapeHtml(uName)} ${isMuted ? '🔇' : ''}</div>
                <div class="admin-row-sub">${u.role === 'admin' ? '🛡️ ადმინი' : 'მაუწყებელი'}</div>
              </div>
              <button class="btn btn-sm btn-primary" type="button" data-dm-uid="${escapeHtml(u.uid)}" data-dm-name="${escapeHtml(uName)}">💬 მიწერა</button>
            </div>`;
        }).join('');

        els.chatDirectoryList.querySelectorAll('[data-dm-uid]').forEach(btn => {
          btn.addEventListener('click', () => {
            if (!myUid) return;
            const otherUid = btn.dataset.dmUid;
            const otherName = btn.dataset.dmName;
            const chatId = [myUid, otherUid].sort().join('__');
            openChatModal(chatId, {
              type: 'dm',
              participants: [myUid, otherUid],
              title: `💬 ${otherName}`,
              sub: 'პირადი მიწერ-მოწერა'
            });
          });
        });
      }
    }
  }

  if (els.chatMemberSearch) els.chatMemberSearch.addEventListener('input', renderChatHub);
  if (els.refreshChatDirBtn) els.refreshChatDirBtn.addEventListener('click', loadChatHub);

  function openGroupModal(groupId = null) {
    if (!els.groupModal) return;
    const me = window.CloudSync ? window.CloudSync.getUser() : null;
    if (!me) {
      showToast('საჭიროა Google-ით შესვლა');
      return;
    }
    const g = groupId ? chatGroupsCache.find(x => x.id === groupId) : null;
    els.groupModalTitle.textContent = g ? '👥 ჯგუფის რედაქტირება' : '👥 ახალი ჯგუფი';
    els.groupIdInput.value = g ? g.id : '';
    els.groupNameInput.value = g ? g.name : '';
    els.deleteGroupBtn.classList.toggle('hidden', !g);

    const selectedSet = new Set(g ? (g.memberUids || []) : [me.uid]);
    const allMembers = chatDirectoryCache.filter(u => u.uid !== me.uid);
    if (allMembers.length === 0) {
      els.groupMembersChecklist.innerHTML = '<p class="muted-small">სხვა რეგისტრირებული წევრები ჯერ არ ჩანს.</p>';
    } else {
      els.groupMembersChecklist.innerHTML = allMembers.map(u => {
        const uName = u.name || u.email || u.uid;
        const checked = selectedSet.has(u.uid) ? 'checked' : '';
        return `
          <label class="group-check-item">
            <input type="checkbox" value="${escapeHtml(u.uid)}" ${checked}>
            <span>${escapeHtml(uName)}</span>
          </label>`;
      }).join('');
    }
    els.groupModal.classList.remove('hidden');
  }

  function closeGroupModal() {
    if (els.groupModal) els.groupModal.classList.add('hidden');
  }

  if (els.addGroupBtn) els.addGroupBtn.addEventListener('click', () => openGroupModal());
  if (els.closeGroupModalBtn) els.closeGroupModalBtn.addEventListener('click', closeGroupModal);
  if (els.groupModal) {
    els.groupModal.addEventListener('click', (e) => {
      if (e.target === els.groupModal) closeGroupModal();
    });
  }

  if (els.groupForm) {
    els.groupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = els.groupIdInput.value || null;
      const name = els.groupNameInput.value.trim();
      if (!name) return;
      const memberUids = Array.from(els.groupMembersChecklist.querySelectorAll('input:checked')).map(cb => cb.value);
      try {
        await window.CloudSync.saveGroup({ name, memberUids }, id);
        closeGroupModal();
        await loadChatHub();
        showToast(id ? 'ჯგუფი განახლდა ✓' : 'ჯგუფი შეიქმნა 👥');
      } catch {
        showToast('ჯგუფის შენახვა ვერ მოხერხდა');
      }
    });
  }

  if (els.deleteGroupBtn) {
    els.deleteGroupBtn.addEventListener('click', async () => {
      const id = els.groupIdInput.value;
      if (!id) return;
      try {
        await window.CloudSync.deleteGroup(id);
        closeGroupModal();
        closeChatModal();
        await loadChatHub();
        showToast('ჯგუფი წაიშალა');
      } catch {
        showToast('ჯგუფის წაშლა ვერ მოხერხდა');
      }
    });
  }

  function getFileBadgeInfo(fileName) {
    const ext = (String(fileName || '').split('.').pop() || '').toLowerCase();
    if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) return { ext: ext.toUpperCase(), color: '#16a34a', label: '📊 Excel ფაილი' };
    if (['doc', 'docx', 'rtf', 'odt'].includes(ext)) return { ext: ext.toUpperCase(), color: '#2563eb', label: '📘 Word დოკუმენტი' };
    if (ext === 'pdf') return { ext: 'PDF', color: '#dc2626', label: '📕 PDF დოკუმენტი' };
    if (['ppt', 'pptx'].includes(ext)) return { ext: ext.toUpperCase(), color: '#ea580c', label: '📙 PowerPoint' };
    if (['zip', 'rar', '7z'].includes(ext)) return { ext: ext.toUpperCase(), color: '#d97706', label: '🗜️ არქივი' };
    if (['mp3', 'wav', 'ogg', 'm4a'].includes(ext)) return { ext: ext.toUpperCase(), color: '#9333ea', label: '🎵 აუდიო' };
    return { ext: (ext || 'FILE').slice(0, 4).toUpperCase(), color: '#475569', label: '📄 დოკუმენტი' };
  }

  let activeChatMessages = [];
  const localMediaMem = new Map();

  function openMediaDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('No IDB'));
      const req = indexedDB.open('ChemiMsaxurebaMedia', 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('chat_media')) {
          req.result.createObjectStore('chat_media', { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function getLocalMedia(msgId) {
    if (!msgId) return '';
    if (localMediaMem.has(msgId)) return localMediaMem.get(msgId);
    try {
      const db = await openMediaDb();
      return await new Promise((resolve) => {
        const tx = db.transaction('chat_media', 'readonly');
        const req = tx.objectStore('chat_media').get(msgId);
        req.onsuccess = () => {
          const val = req.result ? req.result.data : '';
          if (val) localMediaMem.set(msgId, val);
          resolve(val || '');
        };
        req.onerror = () => resolve('');
      });
    } catch {
      return '';
    }
  }

  async function saveLocalMedia(msgId, dataUrl) {
    if (!msgId || !dataUrl) return;
    localMediaMem.set(msgId, dataUrl);
    try {
      const db = await openMediaDb();
      await new Promise((resolve) => {
        const tx = db.transaction('chat_media', 'readwrite');
        tx.objectStore('chat_media').put({ id: msgId, data: dataUrl });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
  }

  async function cacheAndCleanupChatMedia(msgs, myUid) {
    if (!activeChatId || !activeChatMeta || !Array.isArray(msgs)) return;
    const participants = Array.isArray(activeChatMeta.participants) ? activeChatMeta.participants : [];
    for (const m of msgs) {
      if (!m.id || !m.mediaData) continue;
      await saveLocalMedia(m.id, m.mediaData);
      const seen = { ...(m.seenBy || {}), [myUid]: true };
      const shouldClear = activeChatMeta.type === 'dm'
        ? (m.senderUid !== myUid)
        : (participants.length > 0 && participants.every(uid => Boolean(seen[uid])));
      if (shouldClear && window.CloudSync && window.CloudSync.clearMessageMedia) {
        const fallback = m.text || (m.mediaType === 'audio' ? '🎤 ხმოვანი (შენახულია)' : m.mediaType === 'image' ? '🖼️ ფოტო (შენახულია)' : m.mediaType === 'video' ? '🎥 ვიდეო (შენახულია)' : `📄 ${m.fileName || 'ფაილი'} (შენახულია)`);
        window.CloudSync.clearMessageMedia(activeChatId, m.id, fallback).catch(() => {});
      }
    }
  }

  async function renderChatMessages(msgs) {
    if (!els.chatMessagesList) return;
    activeChatMessages = Array.isArray(msgs) ? msgs : [];
    const me = window.CloudSync ? window.CloudSync.getUser() : null;
    const myUid = me ? me.uid : '';
    const myName = state.profile.name || (me && me.displayName) || 'მაუწყებელი';
    if (!msgs || msgs.length === 0) {
      els.chatMessagesList.innerHTML = '<p class="muted-small" style="text-align:center; margin:auto;">შეტყობინებები ჯერ არ არის — დაიწყეთ საუბარი 👋</p>';
      return;
    }

    const unseenIds = msgs
      .filter(m => m.id && (!m.seenBy || !m.seenBy[myUid]))
      .map(m => m.id);
    if (unseenIds.length > 0 && activeChatId && window.CloudSync.markMessagesSeen) {
      window.CloudSync.markMessagesSeen(activeChatId, unseenIds, myName).catch(() => {});
    }
    cacheAndCleanupChatMedia(msgs, myUid);

    const colorMap = {};
    let nextColorIdx = 0;
    const getSenderColorClass = (uid) => {
      if (!uid || uid === myUid) return '';
      if (!(uid in colorMap)) {
        colorMap[uid] = nextColorIdx % 8;
        nextColorIdx++;
      }
      return `chat-u${colorMap[uid]}`;
    };

    const resolvedMedia = {};
    for (const m of msgs) {
      if (m.mediaData) resolvedMedia[m.id] = m.mediaData;
      else if (m.mediaType && m.id) resolvedMedia[m.id] = await getLocalMedia(m.id);
    }

    els.chatMessagesList.innerHTML = msgs.map(m => {
      const isMine = m.senderUid === myUid;
      const dirUser = (chatDirectoryCache || []).find(u => u.uid === m.senderUid);
      const senderName = (dirUser && dirUser.name) || m.senderName || (isMine ? (state.profile.name || 'მე') : 'წევრი');
      const colorCls = isMine ? '' : getSenderColorClass(m.senderUid);
      const dt = m.createdAt && typeof m.createdAt.toDate === 'function' ? m.createdAt.toDate() : null;
      const timeStr = dt ? `${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}` : '';
      const mediaSrc = resolvedMedia[m.id] || '';
      let mediaHtml = '';
      if (mediaSrc) {
        if (m.mediaType === 'image') {
          mediaHtml = `<img class="chat-media-img" src="${mediaSrc}" data-chat-img="${escapeHtml(m.id)}" alt="ფოტო">`;
        } else if (m.mediaType === 'video') {
          mediaHtml = `<video class="chat-media-video" controls playsinline src="${mediaSrc}"></video>`;
        } else if (m.mediaType === 'audio') {
          mediaHtml = `<audio class="chat-media-audio" controls preload="metadata" src="${mediaSrc}"></audio>`;
        } else {
          const badge = getFileBadgeInfo(m.fileName || '');
          mediaHtml = `
            <a class="chat-file-card" href="${mediaSrc}" download="${escapeHtml(m.fileName || 'document')}">
              <span class="chat-file-logo" style="background:${badge.color};">${escapeHtml(badge.ext)}</span>
              <span class="chat-file-meta">
                <span>${escapeHtml(m.fileName || 'დოკუმენტი')}</span>
                <span class="chat-file-type">${escapeHtml(badge.label)} • ⬇️</span>
              </span>
            </a>`;
        }
      }
      const isSuperAdmin = Boolean(window.CloudSync && window.CloudSync.isSuperAdmin && window.CloudSync.isSuperAdmin());
      const canDelete = isMine || isSuperAdmin;
      return `
        <div class="chat-bubble ${isMine ? 'mine' : `theirs ${colorCls}`}">
          <div class="chat-bubble-sender">${escapeHtml(senderName)}</div>
          ${m.text ? `<div>${escapeHtml(m.text)}</div>` : ''}
          ${mediaHtml}
          <div class="chat-bubble-time">
            ${timeStr ? `<span>${timeStr}</span>` : ''}
            <button class="chat-msg-act" type="button" data-msg-info="${escapeHtml(m.id)}" title="ვინ ნახა">ℹ️</button>
            <button class="chat-msg-act" type="button" data-msg-fwd="${escapeHtml(m.id)}" title="გაზიარება">↪️</button>
            ${canDelete ? `<button class="chat-msg-act" type="button" data-msg-del="${escapeHtml(m.id)}" title="წაშლა">🗑️</button>` : ''}
          </div>
        </div>`;
    }).join('');

    els.chatMessagesList.querySelectorAll('[data-chat-img]').forEach(img => {
      img.addEventListener('click', () => {
        openImageViewer(activeChatMeta ? activeChatMeta.title : 'ფოტო', [img.src], 0);
      });
    });

    els.chatMessagesList.querySelectorAll('[data-msg-info]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = activeChatMessages.find(x => x.id === btn.dataset.msgInfo);
        if (m) openMsgInfoModal(m);
      });
    });

    els.chatMessagesList.querySelectorAll('[data-msg-fwd]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = activeChatMessages.find(x => x.id === btn.dataset.msgFwd);
        if (m) openForwardModal(m);
      });
    });

    els.chatMessagesList.querySelectorAll('[data-msg-del]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const msgId = btn.dataset.msgDel;
        const m = activeChatMessages.find(x => x.id === msgId);
        if (!m || !activeChatId || !window.CloudSync || !window.CloudSync.deleteChatMessage) return;
        const ok = confirm('წაიშალოს ეს შეტყობინება?');
        if (!ok) return;
        try {
          await window.CloudSync.deleteChatMessage(activeChatId, msgId);
          showToast('შეტყობინება წაიშალა 🗑️');
        } catch (err) {
          console.warn('deleteChatMessage error:', err);
          showToast('წაშლა ვერ მოხერხდა');
        }
      });
    });

    els.chatMessagesList.scrollTop = els.chatMessagesList.scrollHeight;
  }

  function openMsgInfoModal(m) {
    if (!els.msgInfoModal) return;
    const previewTxt = m.text || (m.mediaType === 'image' ? '🖼️ ფოტო' : m.mediaType === 'video' ? '🎥 ვიდეო' : m.mediaType === 'audio' ? '🎤 ხმოვანი შეტყობინება' : `📄 ${m.fileName || 'დოკუმენტი'}`);
    els.msgInfoPreview.textContent = `${m.senderName || 'წევრი'}: ${previewTxt}`;

    const seenMap = m.seenBy && typeof m.seenBy === 'object' ? m.seenBy : {};
    const entries = Object.entries(seenMap).filter(([uid]) => uid !== m.senderUid);
    els.msgInfoSeenTitle.textContent = `👁️ ნახეს (${entries.length}):`;
    if (entries.length === 0) {
      els.msgInfoSeenList.innerHTML = '<p class="muted-small">სხვას ჯერ არ უნახავს.</p>';
    } else {
      els.msgInfoSeenList.innerHTML = entries.map(([uid, name]) => {
        const dirUser = (chatDirectoryCache || []).find(u => u.uid === uid);
        const displayName = (dirUser && dirUser.name) || name || 'წევრი';
        return `
          <div class="admin-row">
            <div class="admin-row-title">👁️ ${escapeHtml(displayName)}</div>
            <span class="state-badge running">✓ ნახა</span>
          </div>`;
      }).join('');
    }
    els.msgInfoModal.classList.remove('hidden');
  }

  if (els.closeMsgInfoModalBtn) {
    els.closeMsgInfoModalBtn.addEventListener('click', () => els.msgInfoModal.classList.add('hidden'));
  }
  if (els.msgInfoModal) {
    els.msgInfoModal.addEventListener('click', (e) => {
      if (e.target === els.msgInfoModal) els.msgInfoModal.classList.add('hidden');
    });
  }

  function openForwardModal(m) {
    if (!els.forwardModal) return;
    const me = window.CloudSync ? window.CloudSync.getUser() : null;
    const myUid = me ? me.uid : '';
    const myName = state.profile.name || (me && me.displayName) || 'მაუწყებელი';

    const targets = [];
    for (const g of (chatGroupsCache || [])) {
      targets.push({
        chatId: `grp_${g.id}`,
        meta: { type: 'group', groupId: g.id, participants: g.memberUids || [myUid], title: `👥 ${g.name}` },
        label: `👥 ${g.name}`,
        sub: 'ჯგუფი'
      });
    }
    for (const u of (chatDirectoryCache || [])) {
      if (u.uid === myUid) continue;
      const uName = u.name || u.email || u.uid;
      targets.push({
        chatId: [myUid, u.uid].sort().join('__'),
        meta: { type: 'dm', participants: [myUid, u.uid], title: `💬 ${uName}` },
        label: uName,
        sub: 'პირადი ჩატი'
      });
    }

    if (targets.length === 0) {
      els.forwardTargetsList.innerHTML = '<p class="muted-small">ჯგუფები ან წევრები ვერ მოიძებნა.</p>';
    } else {
      els.forwardTargetsList.innerHTML = targets.map((t, i) => `
        <div class="admin-row" style="cursor:pointer;" data-fwd-idx="${i}">
          <div>
            <div class="admin-row-title">${escapeHtml(t.label)}</div>
            <div class="admin-row-sub">${escapeHtml(t.sub)}</div>
          </div>
          <span class="btn btn-sm btn-primary">↪️ გაგზავნა</span>
        </div>
      `).join('');

      els.forwardTargetsList.querySelectorAll('[data-fwd-idx]').forEach(row => {
        row.addEventListener('click', async () => {
          const target = targets[parseInt(row.dataset.fwdIdx, 10)];
          if (!target) return;
          const mediaSrc = m.mediaData || (m.mediaType ? await getLocalMedia(m.id) : '');
          const payload = {
            text: m.text || '',
            mediaType: mediaSrc ? (m.mediaType || '') : '',
            mediaData: mediaSrc,
            fileName: m.fileName || ''
          };
          try {
            lastLocalChatSendMs = Date.now();
            await window.CloudSync.sendChatMessage(target.chatId, target.meta, payload, myName);
            els.forwardModal.classList.add('hidden');
            showToast(`გაზიარდა: ${target.label} ↪️`);
          } catch {
            showToast('გაზიარება ვერ მოხერხდა');
          }
        });
      });
    }
    els.forwardModal.classList.remove('hidden');
  }

  if (els.closeForwardModalBtn) {
    els.closeForwardModalBtn.addEventListener('click', () => els.forwardModal.classList.add('hidden'));
  }
  if (els.forwardModal) {
    els.forwardModal.addEventListener('click', (e) => {
      if (e.target === els.forwardModal) els.forwardModal.classList.add('hidden');
    });
  }

  function isChatMuted(chatId) {
    return Boolean(state.mutedChats && state.mutedChats[chatId]);
  }

  function updateChatMuteUI() {
    if (!els.chatMuteBtn || !activeChatId) return;
    const muted = isChatMuted(activeChatId);
    els.chatMuteBtn.textContent = muted ? '🔇' : '🔔';
    els.chatMuteBtn.title = muted ? 'ხმის ჩართვა' : 'ხმის გათიშვა';
  }

  if (els.chatMuteBtn) {
    els.chatMuteBtn.addEventListener('click', () => {
      if (!activeChatId) return;
      if (!state.mutedChats) state.mutedChats = {};
      if (state.mutedChats[activeChatId]) {
        delete state.mutedChats[activeChatId];
        showToast('🔔 ხმა ჩაირთო ამ ჩატზე');
      } else {
        state.mutedChats[activeChatId] = true;
        showToast('🔇 ხმა გაითიშა ამ ჩატზე');
      }
      saveState();
      updateChatMuteUI();
      renderChatHub();
    });
  }

  function openChatModal(chatId, meta) {
    if (!els.chatModal) return;
    lastChatOpenMs = Date.now();
    if (activeChatUnsub) {
      activeChatUnsub();
      activeChatUnsub = null;
    }
    activeChatId = chatId;
    activeChatMeta = meta;
    els.chatModalTitle.textContent = meta.title || '💬 ჩატი';
    els.chatModalSub.textContent = meta.sub || '';
    updateChatMuteUI();
    if (els.chatEditGroupBtn) {
      els.chatEditGroupBtn.classList.toggle('hidden', meta.type !== 'group');
    }
    els.chatMessagesList.innerHTML = '<p class="muted-small" style="text-align:center; margin:auto;">იტვირთება...</p>';
    els.chatModal.classList.remove('hidden');

    window.CloudSync.ensureChatDoc(chatId, meta).then(() => {
      activeChatUnsub = window.CloudSync.subscribeChatMessages(chatId, renderChatMessages);
    }).catch(() => {});
  }

  function closeChatModal() {
    cancelVoiceRecording();
    if (activeChatUnsub) {
      activeChatUnsub();
      activeChatUnsub = null;
    }
    activeChatId = null;
    activeChatMeta = null;
    if (els.chatModal) els.chatModal.classList.add('hidden');
  }

  if (els.closeChatModalBtn) els.closeChatModalBtn.addEventListener('click', closeChatModal);
  if (els.chatModal) {
    els.chatModal.addEventListener('click', (e) => {
      if (e.target === els.chatModal) closeChatModal();
    });
  }
  if (els.chatEditGroupBtn) {
    els.chatEditGroupBtn.addEventListener('click', () => {
      if (activeChatMeta && activeChatMeta.groupId) {
        openGroupModal(activeChatMeta.groupId);
      }
    });
  }

  // Loud Notification Sound, Vibration & System Notifications
  let notifAudioCtx = null;
  let lastLocalChatSendMs = 0;
  let lastLocalSharedSaveMs = 0;
  let lastChatOpenMs = 0;
  let unsubMyChatsNotif = null;
  let unsubSharedNotif = null;

  function unlockNotifAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!notifAudioCtx) notifAudioCtx = new AC();
      if (notifAudioCtx.state === 'suspended') notifAudioCtx.resume();
    } catch {}
  }

  document.addEventListener('pointerdown', unlockNotifAudio, { passive: true });

  function playMessageNotificationSound() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!notifAudioCtx) notifAudioCtx = new AC();
      if (notifAudioCtx.state === 'suspended') notifAudioCtx.resume();

      const now = notifAudioCtx.currentTime;
      const notes = [880, 1174.66]; // Clear loud two-tone chime (A5 -> D6)
      notes.forEach((freq, i) => {
        const osc = notifAudioCtx.createOscillator();
        const gain = notifAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        gain.gain.setValueAtTime(0.001, now + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.85, now + i * 0.14 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.14 + 0.35);
        osc.connect(gain);
        gain.connect(notifAudioCtx.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.36);
      });
      if (navigator.vibrate) navigator.vibrate([220, 100, 220]);
    } catch {}
  }

  function showSystemNotification(title, body, tag) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opts = {
      body: body || '',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      vibrate: [220, 100, 220],
      tag: tag || 'chemi-msaxureba-msg',
      renotify: true
    };
    try {
      if (swRegistration && swRegistration.showNotification) {
        swRegistration.showNotification(title, opts);
      } else {
        new Notification(title, opts);
      }
    } catch {}
  }

  let unsubPendingNotif = null;
  function stopRealtimeNotifications() {
    if (unsubMyChatsNotif) { unsubMyChatsNotif(); unsubMyChatsNotif = null; }
    if (unsubSharedNotif) { unsubSharedNotif(); unsubSharedNotif = null; }
    if (unsubPendingNotif) { unsubPendingNotif(); unsubPendingNotif = null; }
  }

  function startRealtimeNotifications() {
    stopRealtimeNotifications();
    if (!window.CloudSync || !window.CloudSync.getUser()) return;
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }

    unsubMyChatsNotif = window.CloudSync.subscribeMyChats((chat) => {
      if (Date.now() - lastLocalChatSendMs < 4000) return;
      if (Date.now() - lastChatOpenMs < 4000) return;
      if (activeChatId && activeChatId === chat.id) return;
      if (!chat.lastText) return;
      if (isChatMuted(chat.id)) return;
      const sender = chat.lastSenderName || 'ახალი შეტყობინება';
      const title = chat.type === 'group' && chat.title ? `${chat.title} — ${sender}` : `💬 ${sender}`;
      playMessageNotificationSound();
      showToast(`${title}: ${chat.lastText.slice(0, 45)}`);
      showSystemNotification(title, chat.lastText, `chat_${chat.id}`);
    });

    if (window.CloudSync.subscribePendingUsers && (window.CloudSync.isSuperAdmin() || (window.CloudSync.hasPerm && window.CloudSync.hasPerm('users')))) {
      unsubPendingNotif = window.CloudSync.subscribePendingUsers((newUser, pendingCount) => {
        try { if (pendingCount > 0 && navigator.setAppBadge) navigator.setAppBadge(pendingCount).catch(() => {}); else if (pendingCount === 0 && navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {}); } catch {}
        if (els.adminOpenBtn) {
          let b = els.adminOpenBtn.querySelector('.admin-pending-badge');
          if (pendingCount > 0) {
            if (!b) {
              b = document.createElement('span');
              b.className = 'admin-pending-badge';
              b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;min-width:18px;height:18px;padding:0 5px;margin-left:4px;border-radius:99px;background:#dc2626;color:#fff;font-size:0.7rem;font-weight:800;';
              els.adminOpenBtn.appendChild(b);
            }
            b.textContent = String(pendingCount);
          } else if (b) {
            b.remove();
          }
        }
        if (newUser) {
          const uName = (newUser.profile && newUser.profile.name) || newUser.email || 'ახალი მომხმარებელი';
          const uPhone = (newUser.profile && newUser.profile.phone) ? ' • ' + newUser.profile.phone : '';
          playMessageNotificationSound();
          showToast('🔔 მოლოდინშია: ' + uName + uPhone);
          showSystemNotification('👤 დადასტურების მოლოდინში', uName + uPhone, 'pending_' + (newUser.uid || Date.now()));
        }
      });
    }

    unsubSharedNotif = window.CloudSync.subscribeSharedCongregation((shared) => {
      if (Date.now() - lastLocalSharedSaveMs < 4000) return;
      if (typeof shared.dailyNote === 'string') {
        state.dailyNote = shared.dailyNote;
      }
      applyAnnouncementUI(shared);
      renderProgram();
      if (Array.isArray(shared.serviceMeetings)) {
        state.serviceMeetings = shared.serviceMeetings;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderServiceMeetings();
      }
      if (Array.isArray(shared.territoryCoordinators)) {
        state.territoryCoordinators = shared.territoryCoordinators.slice(0, 2);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderTerritoryCoordinators();
      }
      if (shared.programData && typeof shared.programData === 'object') {
        state.program = { ...state.program, ...shared.programData };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderProgram();
      }
      if (typeof shared.bibleReading === 'string' || typeof shared.bibleReader === 'string') {
        if (typeof shared.bibleReading === 'string') state.program.bibleReading = shared.bibleReading;
        if (typeof shared.bibleReader === 'string') state.program.bibleReader = shared.bibleReader;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        renderProgram();
      }
      const notifText = (state.lastAnnouncementText || shared.announcement || '').trim();
      const notifBody = notifText || 'ახალი განცხადება / ფოტო კრებისთვის';
      playMessageNotificationSound();
      showToast(`📢 კრების განცხადება: ${notifBody.slice(0, 45)}`);
      showSystemNotification('📢 კრების განცხადება', notifBody, 'cong_shared');
    });
  }

  if (els.chatEmojiToggleBtn && els.chatEmojiBar) {
    els.chatEmojiToggleBtn.addEventListener('click', () => {
      els.chatEmojiBar.classList.toggle('hidden');
    });
    els.chatEmojiBar.querySelectorAll('.emoji-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        els.chatMessageInput.value += btn.textContent;
        els.chatMessageInput.focus();
      });
    });
  }

  async function handleChatFileSelected(e) {
    const inputEl = e.target;
    const file = inputEl.files && inputEl.files[0];
    if (!file || !activeChatId || !activeChatMeta) {
      inputEl.value = '';
      return;
    }
    const myName = state.profile.name || (window.CloudSync.getUser()?.displayName) || 'მაუწყებელი';
    const caption = els.chatMessageInput.value.trim();
    showToast('იგზავნება... ⏳');
    try {
      let payload = null;
      if (file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic)$/i.test(file.name)) {
        const compressed = await compressMapImage(file, 960, 0.72);
        payload = { text: caption, mediaType: 'image', mediaData: compressed, fileName: file.name };
      } else {
        if (file.size > 700 * 1024) {
          alert(`ფაილი „${file.name}“ ძალიან დიდია (${Math.round(file.size / 1024)} KB). უფასო ბაზაში იგზავნება მაქსიმუმ 700 KB დოკუმენტი/ვიდეო (ფოტოები ავტომატურად იკუმშება).`);
          return;
        }
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Read error'));
          reader.readAsDataURL(file);
        });
        if (String(dataUrl).length > 940000) {
          alert('ფაილი ძალიან დიდია (მაქს. 700 KB).');
          return;
        }
        const isVid = file.type.startsWith('video/') || /\.(mp4|mov|webm|m4v)$/i.test(file.name);
        payload = {
          text: caption,
          mediaType: isVid ? 'video' : 'file',
          mediaData: dataUrl,
          fileName: file.name
        };
      }
      els.chatMessageInput.value = '';
      if (els.chatEmojiBar) els.chatEmojiBar.classList.add('hidden');
      lastLocalChatSendMs = Date.now();
      await window.CloudSync.sendChatMessage(activeChatId, activeChatMeta, payload, myName);
      showToast('გაიგზავნა ✓');
    } catch (err) {
      alert(`გაგზავნა ვერ მოხერხდა: ${(err && (err.code || err.message)) || 'უცნობი შეცდომა'}`);
    } finally {
      inputEl.value = '';
    }
  }

  if (els.chatGalleryBtn && els.chatGalleryInput) {
    els.chatGalleryBtn.addEventListener('click', () => els.chatGalleryInput.click());
    els.chatGalleryInput.addEventListener('change', handleChatFileSelected);
  }

  // Voice Message Recording (🎤)
  let voiceRecorder = null;
  let voiceStream = null;
  let voiceChunks = [];
  let voiceTimerId = null;
  let voiceSeconds = 0;
  let voiceCancelled = false;

  function resetVoiceUI() {
    if (voiceTimerId) { clearInterval(voiceTimerId); voiceTimerId = null; }
    if (voiceStream) { voiceStream.getTracks().forEach(t => t.stop()); voiceStream = null; }
    voiceRecorder = null;
    voiceChunks = [];
    voiceSeconds = 0;
    if (els.chatVoiceBtn) {
      els.chatVoiceBtn.classList.remove('recording');
      els.chatVoiceBtn.textContent = '🎤';
    }
    if (els.chatVoiceCancelBtn) els.chatVoiceCancelBtn.classList.add('hidden');
    if (els.chatMessageInput) els.chatMessageInput.placeholder = 'დაწერეთ შეტყობინება...';
  }

  function cancelVoiceRecording() {
    if (!voiceRecorder) return;
    voiceCancelled = true;
    try { voiceRecorder.stop(); } catch {}
    resetVoiceUI();
  }

  if (els.chatVoiceCancelBtn) {
    els.chatVoiceCancelBtn.addEventListener('click', cancelVoiceRecording);
  }

  if (els.chatVoiceBtn) {
    els.chatVoiceBtn.addEventListener('click', async () => {
      if (voiceRecorder && voiceRecorder.state === 'recording') {
        voiceCancelled = false;
        try { voiceRecorder.stop(); } catch {}
        return;
      }
      if (!activeChatId || !activeChatMeta) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        showToast('ხმის ჩაწერა ამ ბრაუზერში არ მუშაობს');
        return;
      }
      try {
        voiceStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
          ? 'audio/webm;codecs=opus'
          : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');
        const opts = mime ? { mimeType: mime, audioBitsPerSecond: 24000 } : { audioBitsPerSecond: 24000 };
        voiceRecorder = new MediaRecorder(voiceStream, opts);
        voiceChunks = [];
        voiceCancelled = false;
        voiceSeconds = 0;

        voiceRecorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) voiceChunks.push(ev.data);
        };
        voiceRecorder.onstop = async () => {
          const wasCancelled = voiceCancelled;
          const chunks = voiceChunks;
          const recMime = (voiceRecorder && voiceRecorder.mimeType) || 'audio/webm';
          const targetChatId = activeChatId;
          const targetChatMeta = activeChatMeta;
          resetVoiceUI();
          if (wasCancelled || !chunks.length || !targetChatId || !targetChatMeta) return;

          const blob = new Blob(chunks, { type: recMime });
          const dataUrl = await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(r.result);
            r.onerror = reject;
            r.readAsDataURL(blob);
          });
          if (String(dataUrl).length > 940000) {
            showToast('ხმოვანი ძალიან გრძელია (მაქს. ~2-3 წთ)');
            return;
          }
          const myName = state.profile.name || (window.CloudSync.getUser()?.displayName) || 'მაუწყებელი';
          try {
            lastLocalChatSendMs = Date.now();
            await window.CloudSync.sendChatMessage(targetChatId, targetChatMeta, {
              text: '',
              mediaType: 'audio',
              mediaData: dataUrl,
              fileName: 'voice.webm'
            }, myName);
          } catch {
            showToast('ხმოვანის გაგზავნა ვერ მოხერხდა');
          }
        };

        voiceRecorder.start();
        els.chatVoiceBtn.classList.add('recording');
        els.chatVoiceBtn.textContent = '⏹️';
        if (els.chatVoiceCancelBtn) els.chatVoiceCancelBtn.classList.remove('hidden');
        els.chatMessageInput.placeholder = '🔴 იწერება... 0:00 (დააჭირე ⏹️)';
        voiceTimerId = setInterval(() => {
          voiceSeconds++;
          const m = Math.floor(voiceSeconds / 60);
          const s = String(voiceSeconds % 60).padStart(2, '0');
          els.chatMessageInput.placeholder = `🔴 იწერება... ${m}:${s} (დააჭირე ⏹️)`;
          if (voiceSeconds >= 180 && voiceRecorder && voiceRecorder.state === 'recording') {
            voiceRecorder.stop();
          }
        }, 1000);
      } catch {
        resetVoiceUI();
        showToast('მიკროფონის ნებართვა საჭიროა 🎤');
      }
    });
  }

  if (els.chatSendForm) {
    els.chatSendForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = els.chatMessageInput.value.trim();
      if (!text || !activeChatId || !activeChatMeta) return;
      els.chatMessageInput.value = '';
      if (els.chatEmojiBar) els.chatEmojiBar.classList.add('hidden');
      lastLocalChatSendMs = Date.now();
      const myName = state.profile.name || (window.CloudSync.getUser()?.displayName) || 'მაუწყებელი';
      try {
        await window.CloudSync.sendChatMessage(activeChatId, activeChatMeta, text, myName);
      } catch {
        showToast('გაგზავნა ვერ მოხერხდა');
      }
    });
  }

  // Init
  render();
  startTimerLoop();
})();
