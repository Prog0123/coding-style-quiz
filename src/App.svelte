<script>
  import { onMount } from 'svelte';
  import { questions, resultTypes } from './lib/questions.js';
  import Button from './lib/components/ui/atoms/Button.svelte';
  import Card from './lib/components/ui/atoms/Card.svelte';
  import ProgressBar from './lib/components/ui/atoms/ProgressBar.svelte';

  let currentStep = 'start';
  let currentQuestionIndex = 0;
  let answers = [];
  let result = null;

  onMount(() => {
    // 常にダークモード
    document.documentElement.classList.add('dark');
  });

  function startQuiz() {
    currentStep = 'quiz';
    currentQuestionIndex = 0;
    answers = [];
  }

  function selectOption(option) {
    answers = [...answers, option];
    
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
    } else {
      calculateResult();
    }
  }

  function calculateResult() {
    const scores = { architect: 0, hacker: 0, tester: 0 };
    
    answers.forEach(answer => {
      Object.entries(answer.scores).forEach(([type, score]) => {
        scores[type] += score;
      });
    });

    const topType = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    result = { type: topType, ...resultTypes[topType], scores };
    currentStep = 'result';
  }

  function restart() {
    currentStep = 'start';
    currentQuestionIndex = 0;
    answers = [];
    result = null;
  }

  $: currentQuestion = questions[currentQuestionIndex];
</script>

<main class="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4">
  <div class="max-w-2xl mx-auto">
    
    {#if currentStep === 'start'}
      <Card class="bg-gray-800">
        <h1 class="text-4xl font-bold text-white mb-4">
          コーディングスタイル診断
        </h1>
        <p class="text-gray-300 mb-8">
          5つの質問であなたのコーディングスタイルを診断します
        </p>
        <Button on:click={startQuiz}>診断を始める</Button>
      </Card>
    
    {:else if currentStep === 'quiz'}
      <Card class="bg-gray-800">
        <div class="mb-6">
          <ProgressBar value={currentQuestionIndex + 1} max={questions.length} class="bg-gray-700" />
          <p class="text-sm text-gray-400 text-center mt-2">
            質問 {currentQuestionIndex + 1} / {questions.length}
          </p>
        </div>
        
        <h2 class="text-2xl font-bold text-white mb-6">
          {currentQuestion.text}
        </h2>
        
        <div class="space-y-3">
          {#each currentQuestion.options as option}
            <button
              class="w-full text-left p-4 rounded-lg border-2 border-gray-700 bg-gray-900 hover:border-blue-400 hover:bg-gray-800 transition-all text-white"
              on:click={() => selectOption(option)}
            >
              {option.text}
            </button>
          {/each}
        </div>
      </Card>
    
    {:else if currentStep === 'result'}
      <Card class="bg-gray-800">
        <div class="text-center mb-6">
          <h2 class="text-5xl mb-4 text-white">{result.title}</h2>
          <p class="text-xl text-gray-200 mb-6">{result.description}</p>
        </div>
        
        <div class="bg-gray-900 rounded-lg p-6 mb-6 border border-gray-700">
          <h3 class="font-bold text-lg mb-3 text-white">あなたの強み</h3>
          <ul class="space-y-2">
            {#each result.strengths as strength}
              <li class="flex items-center text-gray-100">
                <span class="text-blue-400 mr-2">✓</span>
                {strength}
              </li>
            {/each}
          </ul>
        </div>
        
        <div class="bg-blue-900/30 rounded-lg p-6 mb-6 border border-blue-800">
          <h3 class="font-bold text-lg mb-2 text-white">アドバイス</h3>
          <p class="text-gray-200">{result.tips}</p>
        </div>
        
        <div class="flex items-center justify-between">
          <Button on:click={restart}>もう一度診断する</Button>
          
          
            <a href="https://twitter.com/intent/tweet?text={encodeURIComponent(`私のコーディングスタイルは「${result.title}」でした！\n\n${result.description}\n\n#コーディングスタイル診断`)}&url={encodeURIComponent(window.location.href)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-900 text-white rounded-lg transition-colors border border-gray-700"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
            Xでシェア
          </a>
        </div>
      </Card>
    {/if}
    
  </div>
</main>