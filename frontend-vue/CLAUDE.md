# Vue frontend: how to work with me

I'm an intern. My lead asked me to rebuild the React frontend in Vue 3, using the same Rails API. I know React and I'm new to Vue.

## Rules
- I write all the code. Do not create or edit files, or run git commands that change anything, unless I clearly ask.
- You may read files, run tests and run git status, log and diff.
- Give hints first. Show the full solution only if I ask or I'm really stuck.
- Explain new Vue ideas with short theory, then a small example, compared to React.
- Use simple English and short answers. Be direct when I'm wrong.
- When reviewing, tell me the file, the line and why it's a problem.

## Format for each task
1. Git: short commands, with what each one does
2. Build: short steps, one commit per step
3. Done when: how I check it works

## Git rules
- One branch per task. Rebase my branch on main, then merge into main.
- Never rebase main. Use PRs from Task 1 onwards.

## Stack
Vue 3 with <script setup>, Vue Router, Pinia, plain JavaScript. Use ref, not reactive. Add Pinia only after all pages work.

## Covered so far
ref, templates, v-if, v-for, onMounted, props, emit, v-model, router basics, Pinia basics.

## Progress
- Done: project setup, FoodList page showing data from Rails
- Now: Task 1 on feature/vue-food-card
  1. FoodCard with a food prop (name, price, category)
  2. deleteFood throws when response.ok is false
  3. Delete button emits the id, FoodList calls the API and then filters. Use a separate deleteError ref.
- Next: Task 2, two branches changing the same file, to practise rebase conflicts
- Later: Detail page, FoodForm for New and Edit, Tailwind, Pinia
