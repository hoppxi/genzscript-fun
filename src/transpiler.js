#!/usr/bin/env node

import { readFileSync, existsSync, mkdirSync, createReadStream, writeFileSync, readdir } from 'fs';
import { basename, extname, join } from 'path';
import { createInterface } from 'readline';

const config = JSON.parse(readFileSync('genz.config.json', 'utf8'));

if (!existsSync(config.outputDir)) {
    mkdirSync(config.outputDir, { recursive: true });
}

// Gen Z to JavaScript keyword mapping
const keywords = {
    'flex': 'let',
    'freshDrop': 'new',
    'facts': 'true',
    'noCap': 'false',
    'shootYourShot': 'try',
    'thisBae': 'this',
    'sendIt': 'do',
    'orNah': 'else',
    'yeet': 'delete',
    'bigMood': 'if',
    'bounceBack': 'return',
    'uhOhInspector': 'debugger',
    'keepRollin': 'continue',
    'snapOut': 'break',
    'slideIn': 'import',
    'lockedIn': 'const',
    'whatEven': 'typeof',
    'rankUp': 'enum',
    'extraAF': 'super',
    'sidekick': 'with',
    'stayLit': 'while',
    'flipTheScript': 'switch',
    'whoDis': 'instanceof',
    'insideJob': 'in',
    'emptyVibes': 'void',
    'tossIt': 'throw',
    'lowKey': 'static',
    'dramaAlert': 'arguments',
    'judgeMe': 'eval',
    'cloutChase': 'public',
    'topSecret': 'private',
    'bubbleWrap': 'protected',
    'squadGoals': 'class',
    'magicSauce': 'function',
    'squadPack': 'package',
    'boosted': 'extends',
    'makesMoves': 'implements',
    'frontFace': 'interface',
    'shipOut': 'export',
    'vibeCheck': 'case',
    'loopDeLoop': 'for',
    'staysLit': 'while',
    'scopeOut': 'var',
    'fetchIt': 'await',
    'blockParty': 'catch',
    'bigBrain': 'finally',
    'sliceIt': 'slice',
    'pumpIt': 'map',
    'spreadTheLove': 'spread',
    'superPower': 'super',
    'chillVibes': 'null',
    'looseChange': 'undefined',
    'plugIn': 'require',
    'passTheTorch': 'function*',
    'nextLevel': 'async',
    'syncVibes': 'await',
    'newGen': 'Object',
    'allTheFeels': 'Array',
    'deepDive': 'Set',
    'twistIt': 'WeakMap',
    'flipIt': 'WeakSet',
    'jamOut': 'Symbol',
    'highKey': 'Map',
    'freshFace': 'Proxy',
    'vibeCheck': 'Reflect',
    'lowKey': 'BigInt',
    'shortCircuit': 'Boolean',
    'fastLane': 'Number',
    'refresh': 'String',
    'sparkIt': 'Date',
    'giveMeFive': 'Error',
    'keepItReal': 'Math',
    'tryMe': 'RegExp',
    'plugAndPlay': 'Promise',
    'classic': 'ArrayBuffer',
    'fullSend': 'DataView',
    'megaMix': 'Float32Array',
    'deepDive': 'Float64Array',
    'byteSize': 'Int8Array',
    'chunkIt': 'Int16Array',
    'byteMe': 'Int32Array',
    'bringTheHeat': 'Uint8Array',
    'crunchTime': 'Uint8ClampedArray',
    'bigBang': 'Uint16Array',
    'blastOff': 'Uint32Array',
    'groundZero': 'BigInt64Array',
    'outOfThisWorld': 'BigUint64Array',
    'allStars': 'WeakMap',
    'galaxyBrain': 'WeakSet',
    'highVoltage': 'JSON',
    'superNova': 'Reflect',
    'spaceTime': 'Intl',
    'mindBlown': 'Proxy',
    'superSecret': 'Symbol',
    'vortex': 'WeakRef',
    'timeTravel': 'FinalizationRegistry',
};

function transpile(input) {
    let output = input;
    for (const [genZWord, jsWord] of Object.entries(keywords)) {
        const regex = new RegExp(`\\b${genZWord}\\b`, 'g');
        output = output.replace(regex, jsWord);
    }
    return output;
}

async function processFile(inputFilePath, outputFilePath) {
    try {
        const fileStream = createReadStream(inputFilePath);
        const rl = createInterface({
            input: fileStream,
            crlfDelay: Infinity
        });

        let data = '';
        for await (const line of rl) {
            data += line + '\n';
        }

        const transpiledCode = transpile(data);

        writeFileSync(outputFilePath, transpiledCode);
        console.log(`Transpiled ${basename(inputFilePath)} -> ${basename(outputFilePath)}`);
    } catch (error) {
        console.error(`Error processing file ${inputFilePath}:`, error);
    }
}

function transpileFiles(inputDir, outputDir, fileExtension) {
    readdir(inputDir, (err, files) => {
        if (err) {
            console.error(`Error reading directory: ${inputDir}`, err);
            return;
        }

        files.forEach((file) => {
            if (extname(file) === fileExtension) {
                const inputFilePath = join(inputDir, file);
                const outputFilePath = join(outputDir, file.replace(fileExtension, '.js'));

                processFile(inputFilePath, outputFilePath);
            }
        });
    });
}

const inputDir = process.argv[2] || config.inputDir;
const outputDir = process.argv[3] || config.outputDir;
const fileExtension = process.argv[4] || config.fileExtension;

transpileFiles(inputDir, outputDir, fileExtension);
