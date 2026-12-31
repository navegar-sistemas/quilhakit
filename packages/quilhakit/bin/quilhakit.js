#!/usr/bin/env node
import { executar } from '../src/cli.js'

process.exitCode = await executar(process.argv.slice(2))
