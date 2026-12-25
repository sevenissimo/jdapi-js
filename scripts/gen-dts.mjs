/**
 * Generates dist/index.d.ts from the public classes in src/.
 * Method lists are extracted from class bodies; parameters keep their
 * names and are typed as any (the wire types are documented in JSDoc).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// Order mirrors the barrel exports in src/index.js.
const classFiles = [
    'src/client.js',
    'src/device.js',
    'src/namespaces/accounts.js',
    'src/namespaces/system.js',
    'src/namespaces/jd.js',
    'src/namespaces/update.js',
    'src/namespaces/config.js',
    'src/namespaces/downloadController.js',
    'src/namespaces/extension.js',
    'src/namespaces/dialog.js',
    'src/namespaces/linkgrabber.js',
    'src/namespaces/downloads.js',
    'src/namespaces/captcha.js',
    'src/namespaces/reconnect.js',
    'src/namespaces/toolbar.js',
    'src/exception.js'
];

function matchingBrace(text, openIndex) {
    let depth = 0;
    for (let i = openIndex; i < text.length; i++) {
        if (text[i] === '{') depth++;
        if (text[i] === '}' && --depth === 0) return i;
    }
    return text.length;
}

function classBlock(text, openIndex) {
    return text.slice(openIndex, matchingBrace(text, openIndex));
}

const declarations = [];
const exportedNames = [];

// Public instance fields that method extraction cannot see (no methods to infer from).
const EXTRA_PROPERTIES = {
    JDDevice: [
        'name: string', 'deviceId: string', 'deviceType: string', 'myJD: JDApiClient',
        'accounts: Accounts', 'config: Config', 'linkgrabber: Linkgrabber', 'captcha: Captcha',
        'downloads: Downloads', 'toolbar: Toolbar', 'downloadcontroller: DownloadController',
        'extensions: Extension', 'jd: JD', 'dialogs: Dialog', 'reconnect: Reconnect',
        'update: Update', 'system: System'
    ],
    Accounts: ['device: JDDevice'],
    System: ['device: JDDevice'],
    JD: ['device: JDDevice'],
    Update: ['device: JDDevice'],
    Config: ['device: JDDevice'],
    DownloadController: ['device: JDDevice'],
    Extension: ['device: JDDevice'],
    Dialog: ['device: JDDevice'],
    Linkgrabber: ['device: JDDevice'],
    Downloads: ['device: JDDevice'],
    Captcha: ['device: JDDevice'],
    Reconnect: ['device: JDDevice'],
    Toolbar: ['device: JDDevice', 'status: any']
};

function splitTopLevelParams(rawParams) {
    const parts = [];
    let depth = 0;
    let quote = null;
    let current = '';
    for (const ch of rawParams) {
        if (quote) {
            current += ch;
            if (ch === quote) quote = null;
            continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { quote = ch; current += ch; continue; }
        if ('([{'.includes(ch)) depth++;
        if (')]}'.includes(ch)) depth--;
        if (ch === ',' && depth === 0) { parts.push(current); current = ''; continue; }
        current += ch;
    }
    if (current.trim()) parts.push(current);
    return parts;
}

for (const file of classFiles) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    const classPattern = /export class (\w+)(?:\s+extends\s+(\w+))?\s*\{/g;
    let match;
    while ((match = classPattern.exec(text)) !== null) {
        const [, name, parent] = match;
        exportedNames.push(name);
        const body = classBlock(text, match.index + match[0].length - 1);
        const members = [...(EXTRA_PROPERTIES[name] ?? [])].map((p) => `    ${p};`);
        const methodPattern = /^\s{4}(static\s+)?(async\s+)?(\w+)\(([\s\S]*?)\)\s*\{/gm;
        let method;
        while ((method = methodPattern.exec(body)) !== null) {
            const [, isStatic, isAsync, methodName, rawParams] = method;
            if (methodName.startsWith('_')) continue;
            const params = splitTopLevelParams(rawParams)
                .map((p) => p.split('=')[0].trim().replace(/^\.\.\./, ''))
                .filter((p) => /^\w+$/.test(p));
            const paramTypes = params.map((p) => `${p}: any`).join(', ');
            const returnType = isAsync ? 'Promise<any>' : 'any';
            members.push(`    ${isStatic ? 'static ' : ''}${methodName}(${paramTypes}): ${returnType};`);
        }
        const extendsClause = parent ? ` extends ${parent}` : '';
        declarations.push(`declare class ${name}${extendsClause} {\n${members.join('\n')}\n}`);
    }
}

const constText = fs.readFileSync(path.join(root, 'src/const.js'), 'utf8');
const constantNames = [...constText.matchAll(/export const (\w+)/g)].map((m) => m[1]);
for (const name of constantNames) {
    declarations.push(`declare const ${name}: string;`);
}

const functionDeclarations = [
    'declare function createClient(options?: any): any;',
    'declare function createSessionStore(storage: any, key?: string): any;',
    'declare function createBrowserSessionStore(key?: string): any;'
];
const functionNames = ['createClient', 'createSessionStore', 'createBrowserSessionStore'];

const output = [
    '// Generated by scripts/gen-dts.mjs - do not edit by hand.',
    ...declarations,
    ...functionDeclarations,
    '',
    `export { ${[...exportedNames, ...constantNames, ...functionNames].join(', ')} };`,
    ''
].join('\n');

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/index.d.ts'), output);
console.log('wrote dist/index.d.ts');
