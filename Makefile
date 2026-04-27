.PHONY: dev content build start lint

dev:
	bun run dev

content:
	bun run build:content


build:
	bun run build

start:
	bun run start

lint:
	bun run lint
