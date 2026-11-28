import { appDir }  from '@itrocks/app-dir'
import { resolve } from 'node:path'

const defaultPath = './data'
let   directory   = resolve(appDir, defaultPath)

export function dataPath(...parts: string[]): string
{
	return resolve(directory, ...parts)
}

export function setDataPath(path = defaultPath, base = appDir): void
{
	directory = resolve(base, path)
}
