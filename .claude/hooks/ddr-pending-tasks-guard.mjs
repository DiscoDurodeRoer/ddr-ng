// Guard for the ddr-pending-tasks agent: it may only see the "Aprobadas" section
// of the DDR-NG Todoist project.
//   pre  -> PreToolUse: blocks any Todoist call outside that section (exit 2).
//   post -> PostToolUse of find-tasks: remembers the ids of the tasks returned,
//           the only ones that can then be read (comments), commented or completed.
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const SECTION_ID = '6j86Q8vR8P4FhwQQ'; // DDR-NG > Aprobadas
const FIND_TASKS_KEYS = new Set(['sectionId', 'limit', 'cursor', 'responsibleUserFiltering']);

const mode = process.argv[2];
const input = JSON.parse(readFileSync(0, 'utf8') || '{}');
const tool = (input.tool_name ?? '').replace(/^mcp__todoist__/, '');
const args = input.tool_input ?? {};
const store = join(tmpdir(), `ddr-pending-tasks-${input.session_id ?? 'default'}.json`);

const loadAllowed = () => {
    try {
        return new Set(JSON.parse(readFileSync(store, 'utf8')));
    } catch {
        return new Set();
    }
};

const deny = (reason) => {
    process.stderr.write(`ddr-pending-tasks: ${reason} Solo puedes acceder a la sección "Aprobadas" (sectionId ${SECTION_ID}) y a sus tareas.`);
    process.exit(2);
};

if (mode === 'post') {
    if (tool === 'find-tasks' && args.sectionId === SECTION_ID) {
        const text = JSON.stringify(input.tool_response ?? '').replace(/\\+"/g, '"');
        const allowed = loadAllowed();
        for (const [, id] of text.matchAll(/"id":"([A-Za-z0-9]+)","content"/g)) allowed.add(id);
        writeFileSync(store, JSON.stringify([...allowed]));
    }
    process.exit(0);
}

const allowed = loadAllowed();
const checkTask = (id) => {
    if (!id || !allowed.has(id)) deny(`la tarea ${id ?? '(sin id)'} no se ha obtenido de la sección Aprobadas.`);
};

switch (tool) {
    case 'find-tasks':
        if (args.sectionId !== SECTION_ID) deny('find-tasks debe usar sectionId de Aprobadas.');
        for (const key of Object.keys(args)) {
            if (!FIND_TASKS_KEYS.has(key)) deny(`find-tasks no admite el parámetro "${key}".`);
        }
        break;
    case 'find-comments':
        if (args.projectId || args.commentId) deny('find-comments solo admite taskId.');
        checkTask(args.taskId);
        break;
    case 'add-comments':
        for (const comment of args.comments ?? []) {
            if (comment.projectId) deny('add-comments solo admite taskId.');
            checkTask(comment.taskId);
        }
        break;
    case 'complete-tasks':
        for (const id of args.ids ?? []) checkTask(id);
        break;
    default:
        deny(`la herramienta ${input.tool_name} no está permitida.`);
}
process.exit(0);
