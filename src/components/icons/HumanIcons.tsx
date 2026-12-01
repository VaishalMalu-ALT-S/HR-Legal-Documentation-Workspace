import React from 'react';
import {
  Signature24Filled,
  DocumentEdit24Color,
  DocumentEdit24Filled,
  DocumentText24Color,
  DocumentText24Filled,
  DocumentArrowUp24Filled,
  CheckmarkCircle24Color,
  CheckmarkCircle24Filled,
  ShieldCheckmark24Color,
  ShieldCheckmark24Filled,
  Person24Color,
  PersonAvailable24Color,
  PersonRibbon24Filled,
  Building24Color,
  Certificate24Color,
  ArrowDownload24Filled,
  Send24Color,
  Send24Filled,
  Bookmark24Color,
  Print24Filled,
  LockClosed24Color,
  LockOpen24Filled,
  Key24Filled,
  Mail24Color,
  Search24Filled,
  Eye24Filled,
  Clock24Color,
  Calendar24Color,
  Share24Filled,
  Copy24Filled,
  Delete24Filled,
  ErrorCircle24Color,
  Warning24Color,
  DocumentQuestionMark24Filled,
  Home24Color,
  ArrowEnterLeft24Filled,
  SignOut24Filled,
  ArrowMove24Filled,
  Options24Color,
  Eraser24Filled,
  Crop24Filled,
  ArrowRotateCounterclockwise24Filled,
  ArrowRotateClockwise24Filled,
  WeatherSunny24Filled,
  Layer24Filled,
  Maximize24Filled,
  ZoomIn24Filled,
  ZoomOut24Filled,
  Add24Filled,
  Subtract24Filled,
  Checkmark24Filled,
  Dismiss24Filled,
  ChevronRight24Filled,
  ChevronDown24Filled,
  ArrowRight24Filled,
  ArrowLeft24Filled,
  ArrowUp24Filled,
  ArrowDown24Filled,
  ArrowClockwise24Filled,
  Table24Color,
  ArrowUndo24Regular,
  ArrowRedo24Regular,
  TextBold24Regular,
  TextItalic24Regular,
  TextUnderline24Regular,
  TextStrikethrough24Regular,
  Color24Regular,
  Highlight24Filled,
  TextBulletList24Regular,
  TextNumberListLtr24Regular,
  TextIndentIncreaseLtr24Regular,
  TextIndentDecreaseLtr24Regular,
  TextAlignLeft24Regular,
  TextAlignCenter24Regular,
  TextAlignRight24Regular,
  TextAlignJustify24Regular,
} from '@fluentui/react-icons';

export interface IconProps {
  size?: number | string;
  className?: string;
}

const wrap = (
  FluentComponent: React.ComponentType<{ className?: string; style?: React.CSSProperties }>
): React.FC<IconProps> => {
  return ({ size = 18, className = '' }) => (
    <FluentComponent
      className={`shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size }}
    />
  );
};

/* ── 1. Navigation & Core Workspace (Microsoft Fluent UI) ───────────── */

export const SigningPenIcon = wrap(Signature24Filled);
export const LetterheadSheetIcon = wrap(DocumentEdit24Color);
export const LetterheadSheetMonoIcon = wrap(DocumentEdit24Filled);
export const DraftsFolioIcon = wrap(DocumentText24Color);
export const DraftsFolioMonoIcon = wrap(DocumentText24Filled);
export const DraftComposeIcon = wrap(DocumentEdit24Filled);
export const PipelineBadgeIcon = wrap(CheckmarkCircle24Filled);
export const PipelineBadgeColorIcon = wrap(CheckmarkCircle24Color);
export const VerifiedShieldIcon = wrap(ShieldCheckmark24Color);
export const ShieldOutlineIcon = wrap(ShieldCheckmark24Filled);

/* ── 2. Humanized People & Role Portraits ────────────────────────────── */

export const HumanUserIcon = wrap(Person24Color);
export const HrPersonIcon = wrap(PersonAvailable24Color);
export const ExecutiveDirectorIcon = wrap(PersonRibbon24Filled);
export const BoardDirectorIcon = wrap(PersonRibbon24Filled);

/* ── 3. Document Transfer & Tray Metaphors ───────────────────────────── */

export const ImportTrayIcon = wrap(DocumentArrowUp24Filled);
export const ExportTrayIcon = wrap(ArrowDownload24Filled);
export const WordDocImportIcon = wrap(DocumentArrowUp24Filled);
export const SendDispatchIcon = wrap(Send24Filled);
export const SendDispatchColorIcon = wrap(Send24Color);
export const RibbonBookmarkIcon = wrap(Bookmark24Color);
export const PrintDocIcon = wrap(Print24Filled);

/* ── 4. Corporate, Legal & Security Objects ──────────────────────────── */

export const CorporateBuildingIcon = wrap(Building24Color);
export const CorporateSealIcon = wrap(Certificate24Color);
export const PadlockIcon = wrap(LockClosed24Color);
export const UnlockPadlockIcon = wrap(LockOpen24Filled);
export const KeyAccessIcon = wrap(Key24Filled);
export const MailEnvelopeIcon = wrap(Mail24Color);
export const SearchGlassIcon = wrap(Search24Filled);
export const EyePreviewIcon = wrap(Eye24Filled);
export const ClockTimeIcon = wrap(Clock24Color);
export const CalendarDeskIcon = wrap(Calendar24Color);
export const ShareLinkIcon = wrap(Share24Filled);
export const CopyDocIcon = wrap(Copy24Filled);
export const TrashDiscardIcon = wrap(Delete24Filled);
export const AlertNoticeIcon = wrap(ErrorCircle24Color);
export const WarningTriangleIcon = wrap(Warning24Color);
export const DocMissingIcon = wrap(DocumentQuestionMark24Filled);
export const HomeWorkspaceIcon = wrap(Home24Color);
export const SignInDoorIcon = wrap(ArrowEnterLeft24Filled);
export const SignOutDoorIcon = wrap(SignOut24Filled);

/* ── 5. Signature & Canvas Manipulation Controls ─────────────────────── */

export const MoveHandIcon = wrap(ArrowMove24Filled);
export const SettingsTuneIcon = wrap(Options24Color);
export const CleanInkEraserIcon = wrap(Eraser24Filled);
export const CropFrameIcon = wrap(Crop24Filled);
export const RotateLeftIcon = wrap(ArrowRotateCounterclockwise24Filled);
export const RotateRightIcon = wrap(ArrowRotateClockwise24Filled);
export const BrightnessSunIcon = wrap(WeatherSunny24Filled);
export const ContrastDialIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 2v16a8 8 0 0 1 0-16Z" fill="currentColor" />
  </svg>
);
export const LayersStackIcon = wrap(Layer24Filled);
export const FitFrameIcon = wrap(Maximize24Filled);
export const ZoomPlusIcon = wrap(ZoomIn24Filled);
export const ZoomMinusIcon = wrap(ZoomOut24Filled);

/* ── 6. Editor Formatting & Basic Directional Icons ───────────────────── */

export const PlusAddIcon = wrap(Add24Filled);
export const MinusRemoveIcon = wrap(Subtract24Filled);
export const CheckMarkIcon = wrap(Checkmark24Filled);
export const CloseCrossIcon = wrap(Dismiss24Filled);
export const ChevronRightIcon = wrap(ChevronRight24Filled);
export const ChevronDownIcon = wrap(ChevronDown24Filled);
export const ArrowRightIcon = wrap(ArrowRight24Filled);
export const ArrowLeftIcon = wrap(ArrowLeft24Filled);
export const ArrowUpIcon = wrap(ArrowUp24Filled);
export const ArrowDownIcon = wrap(ArrowDown24Filled);
export const SpinnerLoaderIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.2" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);
export const RefreshSyncIcon = wrap(ArrowClockwise24Filled);
export const TableGridIcon = wrap(Table24Color);
export const UndoIcon = wrap(ArrowUndo24Regular);
export const RedoIcon = wrap(ArrowRedo24Regular);
export const BoldIcon = wrap(TextBold24Regular);
export const ItalicIcon = wrap(TextItalic24Regular);
export const UnderlineIcon = wrap(TextUnderline24Regular);
export const StrikeIcon = wrap(TextStrikethrough24Regular);
export const PaletteColorIcon = wrap(Color24Regular);
export const HighlightPenIcon = wrap(Highlight24Filled);
export const ListBulletIcon = wrap(TextBulletList24Regular);
export const ListNumberIcon = wrap(TextNumberListLtr24Regular);
export const IndentMoreIcon = wrap(TextIndentIncreaseLtr24Regular);
export const IndentLessIcon = wrap(TextIndentDecreaseLtr24Regular);
export const AlignLeftIcon = wrap(TextAlignLeft24Regular);
export const AlignCenterIcon = wrap(TextAlignCenter24Regular);
export const AlignRightIcon = wrap(TextAlignRight24Regular);
export const AlignJustifyIcon = wrap(TextAlignJustify24Regular);
