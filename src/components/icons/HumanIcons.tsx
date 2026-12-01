import React from 'react';
import {
  PenTool,
  FilePenLine,
  FileText,
  FileUp,
  CheckCircle2,
  ShieldCheck,
  User,
  UserCheck,
  Award,
  Building2,
  BadgeCheck,
  Download,
  Send,
  Bookmark,
  Printer,
  Lock,
  Unlock,
  KeyRound,
  Mail,
  Search,
  Eye,
  Clock,
  Calendar,
  Share2,
  Copy,
  Trash2,
  AlertCircle,
  AlertTriangle,
  FileQuestion,
  Home,
  LogIn,
  LogOut,
  Move,
  SlidersHorizontal,
  Eraser,
  Crop,
  RotateCcw,
  RotateCw,
  Sun,
  Layers,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Plus,
  Minus,
  Check,
  X,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Table,
  Undo2,
  Redo2,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Palette,
  Highlighter,
  List,
  ListOrdered,
  IndentIncrease,
  IndentDecrease,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  type LucideProps,
} from 'lucide-react';

export interface IconProps {
  size?: number | string;
  className?: string;
}

const wrap = (LucideIcon: React.ComponentType<LucideProps>): React.FC<IconProps> => {
  return ({ size = 18, className = '' }) => (
    <LucideIcon
      size={size}
      strokeWidth={1.6}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
};

/* ── 1. Navigation & Core Workspace ───────────────────────────────────── */

export const SigningPenIcon = wrap(PenTool);
export const LetterheadSheetIcon = wrap(FilePenLine);
export const LetterheadSheetMonoIcon = wrap(FilePenLine);
export const DraftsFolioIcon = wrap(FileText);
export const DraftsFolioMonoIcon = wrap(FileText);
export const DraftComposeIcon = wrap(FilePenLine);
export const PipelineBadgeIcon = wrap(CheckCircle2);
export const PipelineBadgeColorIcon = wrap(CheckCircle2);
export const VerifiedShieldIcon = wrap(ShieldCheck);
export const ShieldOutlineIcon = wrap(ShieldCheck);

/* ── 2. People & Role Icons ───────────────────────────────────────────── */

export const HumanUserIcon = wrap(User);
export const HrPersonIcon = wrap(UserCheck);
export const ExecutiveDirectorIcon = wrap(Award);
export const BoardDirectorIcon = wrap(Award);

/* ── 3. Document Transfer & Actions ───────────────────────────────────── */

export const ImportTrayIcon = wrap(FileUp);
export const ExportTrayIcon = wrap(Download);
export const WordDocImportIcon = wrap(FileUp);
export const SendDispatchIcon = wrap(Send);
export const SendDispatchColorIcon = wrap(Send);
export const RibbonBookmarkIcon = wrap(Bookmark);
export const PrintDocIcon = wrap(Printer);

/* ── 4. Corporate, Legal & Security ───────────────────────────────────── */

export const CorporateBuildingIcon = wrap(Building2);
export const CorporateSealIcon = wrap(BadgeCheck);
export const PadlockIcon = wrap(Lock);
export const UnlockPadlockIcon = wrap(Unlock);
export const KeyAccessIcon = wrap(KeyRound);
export const MailEnvelopeIcon = wrap(Mail);
export const SearchGlassIcon = wrap(Search);
export const EyePreviewIcon = wrap(Eye);
export const ClockTimeIcon = wrap(Clock);
export const CalendarDeskIcon = wrap(Calendar);
export const ShareLinkIcon = wrap(Share2);
export const CopyDocIcon = wrap(Copy);
export const TrashDiscardIcon = wrap(Trash2);
export const AlertNoticeIcon = wrap(AlertCircle);
export const WarningTriangleIcon = wrap(AlertTriangle);
export const DocMissingIcon = wrap(FileQuestion);
export const HomeWorkspaceIcon = wrap(Home);
export const SignInDoorIcon = wrap(LogIn);
export const SignOutDoorIcon = wrap(LogOut);

/* ── 5. Signature & Canvas Manipulation Controls ─────────────────────── */

export const MoveHandIcon = wrap(Move);
export const SettingsTuneIcon = wrap(SlidersHorizontal);
export const CleanInkEraserIcon = wrap(Eraser);
export const CropFrameIcon = wrap(Crop);
export const RotateLeftIcon = wrap(RotateCcw);
export const RotateRightIcon = wrap(RotateCw);
export const BrightnessSunIcon = wrap(Sun);
export const ContrastDialIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 3a9 9 0 0 0 0 18V3Z" fill="currentColor" />
  </svg>
);
export const LayersStackIcon = wrap(Layers);
export const FitFrameIcon = wrap(Maximize2);
export const ZoomPlusIcon = wrap(ZoomIn);
export const ZoomMinusIcon = wrap(ZoomOut);

/* ── 6. Editor Formatting & Directional Icons ─────────────────────────── */

export const PlusAddIcon = wrap(Plus);
export const MinusRemoveIcon = wrap(Minus);
export const CheckMarkIcon = wrap(Check);
export const CloseCrossIcon = wrap(X);
export const ChevronRightIcon = wrap(ChevronRight);
export const ChevronDownIcon = wrap(ChevronDown);
export const ArrowRightIcon = wrap(ArrowRight);
export const ArrowLeftIcon = wrap(ArrowLeft);
export const ArrowUpIcon = wrap(ArrowUp);
export const ArrowDownIcon = wrap(ArrowDown);
export const SpinnerLoaderIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeOpacity="0.2" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
export const RefreshSyncIcon = wrap(RefreshCw);
export const TableGridIcon = wrap(Table);
export const UndoIcon = wrap(Undo2);
export const RedoIcon = wrap(Redo2);
export const BoldIcon = wrap(Bold);
export const ItalicIcon = wrap(Italic);
export const UnderlineIcon = wrap(Underline);
export const StrikeIcon = wrap(Strikethrough);
export const PaletteColorIcon = wrap(Palette);
export const HighlightPenIcon = wrap(Highlighter);
export const ListBulletIcon = wrap(List);
export const ListNumberIcon = wrap(ListOrdered);
export const IndentMoreIcon = wrap(IndentIncrease);
export const IndentLessIcon = wrap(IndentDecrease);
export const AlignLeftIcon = wrap(AlignLeft);
export const AlignCenterIcon = wrap(AlignCenter);
export const AlignRightIcon = wrap(AlignRight);
export const AlignJustifyIcon = wrap(AlignJustify);
