/** Живёт в дизайн-системе; ре-экспорт, чтобы `@/src/lib/utils` остался одной точкой входа. */
export { cn } from '@repo/ui/lib/utils'

/**
 * Имя группы для показа. Живёт в `@repo/core/group` — правило общее с платформой:
 * разойдись копии, и ученик увидел бы группу не под тем именем, что назвала школа.
 */
export { GROUP_LABEL_SELECT, getGroupName, type GroupLabel } from '@repo/core/group'
