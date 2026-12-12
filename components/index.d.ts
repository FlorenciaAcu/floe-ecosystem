import type * as React from 'react';
type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'inverse'; size?: 'md' | 'sm'; block?: boolean; as?: 'a' | 'button'; href?: string }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface BadgeProps { tone?: Tone; dot?: boolean; children?: React.ReactNode; className?: string }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface CardProps { href?: string; target?: string; tone?: 'default' | 'soft' | 'inverse'; eyebrow?: React.ReactNode; title?: React.ReactNode; footer?: React.ReactNode; onClick?: () => void; children?: React.ReactNode; className?: string }
export declare function Card(props: CardProps): React.ReactElement;
export interface SectionHeaderProps { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; level?: 1 | 2; className?: string }
export declare function SectionHeader(props: SectionHeaderProps): React.ReactElement;
export interface TabsProps { items: { id: string; label: React.ReactNode }[]; value?: string; defaultValue?: string; onChange?: (id: string) => void; label?: string; className?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface StatProps { label: React.ReactNode; value: React.ReactNode; hint?: React.ReactNode; badge?: React.ReactNode; className?: string }
export declare function Stat(props: StatProps): React.ReactElement;
export interface ProgressProps { value: number; max?: number; label?: string; valueLabel?: React.ReactNode; className?: string }
export declare function Progress(props: ProgressProps): React.ReactElement;
export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode; hint?: React.ReactNode; error?: React.ReactNode; multiline?: boolean }
export declare function Field(props: FieldProps): React.ReactElement;
export interface ToggleProps extends React.InputHTMLAttributes<HTMLInputElement> { label: React.ReactNode }
export declare function Toggle(props: ToggleProps): React.ReactElement;
export interface CalloutProps { tone?: Exclude<Tone, 'neutral'>; title?: React.ReactNode; children?: React.ReactNode; className?: string }
export declare function Callout(props: CalloutProps): React.ReactElement;
export interface EmptyStateProps { title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; className?: string }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface AccordionItem { id: string; done?: boolean; doneLabel?: string; number?: React.ReactNode; title: React.ReactNode; subtitle?: React.ReactNode; content: React.ReactNode }
export interface AccordionProps { items: AccordionItem[]; defaultOpen?: string[]; className?: string }
export declare function Accordion(props: AccordionProps): React.ReactElement;
export interface ChecklistProps { items: { id: string; label: React.ReactNode; description?: React.ReactNode }[]; value?: string[]; defaultValue?: string[]; onChange?: (ids: string[]) => void; showCount?: boolean; className?: string }
export declare function Checklist(props: ChecklistProps): React.ReactElement;
export interface FilterChipsProps { options: { id: string; label: React.ReactNode }[]; multiple?: boolean; value?: string | string[]; defaultValue?: string | string[]; onChange?: (v: string | string[]) => void; label?: string; className?: string }
export declare function FilterChips(props: FilterChipsProps): React.ReactElement;
export interface QuoteProps { children: React.ReactNode; cite?: React.ReactNode; size?: 'md' | 'lg'; className?: string }
export declare function Quote(props: QuoteProps): React.ReactElement;
export interface StepsProps { items: { title: React.ReactNode; description?: React.ReactNode; number?: React.ReactNode }[]; layout?: 'list' | 'row' | 'grid' | 'notes'; start?: number; numbered?: boolean; className?: string }
export declare function Steps(props: StepsProps): React.ReactElement;
export interface SideNavProps { title: React.ReactNode; subtitle?: React.ReactNode; items: { id: string; label: React.ReactNode; number?: React.ReactNode; group?: string; done?: boolean }[]; value?: string; onChange?: (id: string) => void; label?: string; drawerTitle?: React.ReactNode; showProgress?: boolean; variant?: 'default' | 'flags' }
export declare function SideNav(props: SideNavProps): React.ReactElement;
export interface PagerProps { count: number; value: number; onChange: (i: number) => void; labels?: string[]; prevLabel?: string; nextLabel?: string; nextVariant?: 'primary' | 'secondary'; variant?: 'dots' | 'links'; className?: string }
export declare function Pager(props: PagerProps): React.ReactElement;
export declare function OpenCue(props: { className?: string }): React.ReactElement;
export interface SelectionFrameProps { children?: React.ReactNode; as?: string; className?: string; style?: React.CSSProperties }
export declare function SelectionFrame(props: SelectionFrameProps): React.ReactElement;
export interface MetaListProps { items: { label: React.ReactNode; value: React.ReactNode }[]; className?: string }
export declare function MetaList(props: MetaListProps): React.ReactElement;
export interface HeroProps { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; meta?: { label: React.ReactNode; value: React.ReactNode }[]; actions?: React.ReactNode; className?: string }
export declare function Hero(props: HeroProps): React.ReactElement;
export declare function Prose(props: { children?: React.ReactNode; as?: string; className?: string }): React.ReactElement;
export interface ReflectionProps { paper?: boolean; question: React.ReactNode; eyebrow?: React.ReactNode; hint?: React.ReactNode; storageKey?: string; value?: string; defaultValue?: string; onChange?: (v: string) => void; placeholder?: string; rows?: number; id?: string; className?: string }
export declare function Reflection(props: ReflectionProps): React.ReactElement;
export interface ToastProps { open: boolean; onClose?: () => void; duration?: number; inline?: boolean; children?: React.ReactNode }
export declare function Toast(props: ToastProps): React.ReactElement;
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { icon: 'menu' | 'close' | 'sun' | 'moon' | 'star' | 'download' | 'copy' | 'search'; label: string; pressed?: boolean; variant?: 'default' | 'ghost' }
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export interface TableProps { columns: { key: string; label: React.ReactNode; num?: boolean }[]; rows: Record<string, React.ReactNode>[]; caption?: string; rowHeader?: boolean; zebra?: boolean; className?: string }
export declare function Table(props: TableProps): React.ReactElement;
export interface TimelineProps { items: { when: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; key?: boolean }[]; className?: string }
export declare function Timeline(props: TimelineProps): React.ReactElement;
export interface MatrixCell { title: React.ReactNode; text?: React.ReactNode; eyebrow?: React.ReactNode; focus?: boolean }
export interface MatrixProps { cells: [MatrixCell, MatrixCell, MatrixCell, MatrixCell]; x: { low?: string; high?: string; label?: string }; y: { low?: string; high?: string; label?: string }; label?: string; caption?: React.ReactNode; className?: string }
export declare function Matrix(props: MatrixProps): React.ReactElement;
export interface GlossaryProps { items: { term: React.ReactNode; definition: React.ReactNode }[]; className?: string }
export declare function Glossary(props: GlossaryProps): React.ReactElement;
export interface BarListProps { items: { label: React.ReactNode; value: number; valueLabel?: React.ReactNode; muted?: boolean }[]; max?: number; label?: string; className?: string }
export declare function BarList(props: BarListProps): React.ReactElement;
export interface ApplySide { label?: string; title?: React.ReactNode; text?: React.ReactNode; try?: React.ReactNode; tryLabel?: string; children?: React.ReactNode }
export interface ApplyProps { personal?: ApplySide; work?: ApplySide; className?: string }
export declare function Apply(props: ApplyProps): React.ReactElement;
export interface ActionPlanProps { when?: React.ReactNode; trigger?: React.ReactNode; action?: React.ReactNode; first?: React.ReactNode; signal?: React.ReactNode; labels?: Partial<Record<'when' | 'trigger' | 'action' | 'first' | 'signal', string>>; label?: string; className?: string }
export declare function ActionPlan(props: ActionPlanProps): React.ReactElement;
export interface ShiftProps { from: React.ReactNode; to: React.ReactNode; fromLabel?: string; toLabel?: string; className?: string }
export declare function Shift(props: ShiftProps): React.ReactElement;
export interface ScaleProps { label: React.ReactNode; max?: number; value?: number; defaultValue?: number; onChange?: (v: number) => void; minLabel?: string; maxLabel?: string; name?: string; className?: string }
export declare function Scale(props: ScaleProps): React.ReactElement;
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label: React.ReactNode; options: { value: string; label: string }[]; hint?: React.ReactNode; placeholder?: string }
export declare function Select(props: SelectProps): React.ReactElement;
export interface DialogProps { open: boolean; onClose?: () => void; title: React.ReactNode; actions?: React.ReactNode; inline?: boolean; children?: React.ReactNode }
export declare function Dialog(props: DialogProps): React.ReactElement;
export declare function SkipLink(props: { href?: string; children?: React.ReactNode; className?: string }): React.ReactElement;
export interface DownloadPdfOptions { element?: Element; filename?: string; theme?: 'light' | 'current'; onBefore?: () => void | Promise<void>; onAfter?: () => void }
export declare function downloadPdf(opts?: DownloadPdfOptions): Promise<{ via: 'downloads' | 'link' | 'print' }>;
export interface DownloadPdfProps { filename?: string; target?: string; theme?: 'light' | 'current'; onBefore?: () => void | Promise<void>; onAfter?: () => void; variant?: 'primary' | 'secondary' | 'ghost'; size?: 'md' | 'sm'; children?: React.ReactNode; className?: string }
export declare function DownloadPdf(props: DownloadPdfProps): React.ReactElement;
export type StickerName = 'cat' | 'mug' | 'pizza' | 'fries' | 'swim' | 'pilates' | 'laptop' | 'flag' | 'pump' | 'code' | 'health' | 'agro' | 'cylinder' | 'house' | 'scales';
export interface StickerProps { name: StickerName; size?: number; rotate?: number; label?: string; caption?: React.ReactNode; className?: string }
export declare function Sticker(props: StickerProps): React.ReactElement;
export interface CanvasProps { title?: React.ReactNode; label?: string; children?: React.ReactNode; className?: string }
export declare function Canvas(props: CanvasProps): React.ReactElement;
export interface CaseListProps { items: { sector?: string; name: string; tagline?: string; href: string; onClick?: (e: React.MouseEvent) => void }[]; className?: string }
export declare function CaseList(props: CaseListProps): React.ReactElement;
export interface ProcessStepsProps { items: { title: string; description: string }[]; className?: string }
export declare function ProcessSteps(props: ProcessStepsProps): React.ReactElement;
export interface DecisionsProps { items: { title: string; text: string }[]; className?: string }
export declare function Decisions(props: DecisionsProps): React.ReactElement;
export interface SystemMapProps { steps: { title: string; text?: string }[]; label?: string; className?: string }
export declare function SystemMap(props: SystemMapProps): React.ReactElement;
export interface CaseOutlineProps { items: { id: string; label: string }[]; value?: string; onChange?: (id: string) => void; className?: string }
export declare function CaseOutline(props: CaseOutlineProps): React.ReactElement;
export declare function NotebookSheet(props: { children?: React.ReactNode; className?: string }): React.ReactElement;
export declare function GlassPanel(props: { children?: React.ReactNode; className?: string }): React.ReactElement;
declare global { interface Window { FlorenciaUX: { Button: typeof Button; Badge: typeof Badge; Card: typeof Card; SectionHeader: typeof SectionHeader; Tabs: typeof Tabs; Stat: typeof Stat; Progress: typeof Progress; Field: typeof Field; Toggle: typeof Toggle; Callout: typeof Callout; EmptyState: typeof EmptyState; Accordion: typeof Accordion; Checklist: typeof Checklist; FilterChips: typeof FilterChips; Quote: typeof Quote; Steps: typeof Steps; SideNav: typeof SideNav; Pager: typeof Pager; OpenCue: typeof OpenCue; SelectionFrame: typeof SelectionFrame; MetaList: typeof MetaList; Hero: typeof Hero; Prose: typeof Prose; Reflection: typeof Reflection; Toast: typeof Toast; IconButton: typeof IconButton; Table: typeof Table; Timeline: typeof Timeline; Matrix: typeof Matrix; Glossary: typeof Glossary; BarList: typeof BarList; Apply: typeof Apply; ActionPlan: typeof ActionPlan; Shift: typeof Shift; Scale: typeof Scale; Select: typeof Select; Dialog: typeof Dialog; SkipLink: typeof SkipLink; DownloadPdf: typeof DownloadPdf; downloadPdf: typeof downloadPdf; Sticker: typeof Sticker; Canvas: typeof Canvas; CaseList: typeof CaseList; ProcessSteps: typeof ProcessSteps; Decisions: typeof Decisions; SystemMap: typeof SystemMap; CaseOutline: typeof CaseOutline; NotebookSheet: typeof NotebookSheet; GlassPanel: typeof GlassPanel } } }
