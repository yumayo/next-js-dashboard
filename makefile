.DEFAULT_GOAL := initialize

.PHONY: initialize initialize_claude

initialize: initialize_claude

initialize_claude:
	mkdir -p .claude.local
	[ ! -f .claude.local/.claude.json ] && echo '{}' > .claude.local/.claude.json || true
	mkdir -p .claude.local/.claude
