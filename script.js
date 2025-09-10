// Marathon Training Guide JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initializeNavigation();
    loadDynamicContent();
    setupTabSystem();
});

// Navigation System
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(nl => nl.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Smooth scroll for mobile
            if (window.innerWidth <= 768) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Load dynamic content for better performance
function loadDynamicContent() {
    const dynamicContent = document.getElementById('dynamic-content');
    
    const sectionsHTML = `
        <!-- Getting Started Section -->
        <section id="getting-started" class="content-section">
            <div class="section-header">
                <h2>Getting Started</h2>
                <p class="section-subtitle">Building your foundation for marathon success</p>
            </div>

            <div class="content-wrapper">
                <div class="info-card mb-xl">
                    <h3>Prerequisites</h3>
                    <ul class="checklist">
                        <li><i class="fas fa-check"></i> Ability to run continuously for 30 minutes</li>
                        <li><i class="fas fa-check"></i> Running base of 15-20 miles per week</li>
                        <li><i class="fas fa-check"></i> 6 months of consistent running experience</li>
                        <li><i class="fas fa-check"></i> No current injuries or medical concerns</li>
                    </ul>
                </div>

                <div class="training-phases">
                    <h3 class="text-center mb-lg">Training Phases</h3>
                    <div class="content-grid">
                        <div class="info-card">
                            <div class="card-icon">
                                <i class="fas fa-seedling"></i>
                            </div>
                            <h4>Base Building</h4>
                            <span class="phase-duration" style="color: var(--accent-orange); font-weight: 600;">8-12 weeks</span>
                            <p>Focus on easy miles and building aerobic capacity</p>
                        </div>
                        <div class="info-card">
                            <div class="card-icon">
                                <i class="fas fa-chart-line"></i>
                            </div>
                            <h4>Build-Up</h4>
                            <span class="phase-duration" style="color: var(--accent-orange); font-weight: 600;">6-8 weeks</span>
                            <p>Add tempo runs and increase weekly mileage</p>
                        </div>
                        <div class="info-card">
                            <div class="card-icon">
                                <i class="fas fa-mountain"></i>
                            </div>
                            <h4>Peak Training</h4>
                            <span class="phase-duration" style="color: var(--accent-orange); font-weight: 600;">3-4 weeks</span>
                            <p>Highest mileage with long runs up to 20-22 miles</p>
                        </div>
                        <div class="info-card">
                            <div class="card-icon">
                                <i class="fas fa-arrow-down"></i>
                            </div>
                            <h4>Taper</h4>
                            <span class="phase-duration" style="color: var(--accent-orange); font-weight: 600;">2-3 weeks</span>
                            <p>Reduce volume while maintaining intensity</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Training Plans Section -->
        <section id="training-plans" class="content-section">
            <div class="section-header">
                <h2>Training Plans</h2>
                <p class="section-subtitle">Structured approaches for different experience levels</p>
            </div>

            <div class="plan-tabs">
                <button class="tab-button active" data-tab="beginner">Beginner</button>
                <button class="tab-button" data-tab="intermediate">Intermediate</button>
                <button class="tab-button" data-tab="advanced">Advanced</button>
            </div>

            <div class="tab-content active" id="beginner">
                <div class="highlight-box mb-xl">
                    <h3>Beginner Plan (16-20 weeks)</h3>
                    <p>Perfect for first-time marathoners focusing on completion</p>
                </div>
                
                <div class="weekly-structure">
                    <h4 class="text-center mb-lg">Weekly Structure</h4>
                    <div class="content-grid">
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Monday</strong>
                            <span>Rest or cross-training</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Tuesday</strong>
                            <span>Easy run (3-5 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Wednesday</strong>
                            <span>Cross-training or rest</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Thursday</strong>
                            <span>Easy run (3-5 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Friday</strong>
                            <span>Rest</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Saturday</strong>
                            <span>Easy run (4-6 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Sunday</strong>
                            <span>Long run (builds to 20 miles)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tab-content" id="intermediate">
                <div class="highlight-box mb-xl">
                    <h3>Intermediate Plan (16-18 weeks)</h3>
                    <p>For runners with marathon experience seeking improvement</p>
                </div>
                
                <div class="weekly-structure">
                    <h4 class="text-center mb-lg">Weekly Structure</h4>
                    <div class="content-grid">
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Monday</strong>
                            <span>Rest or easy run</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Tuesday</strong>
                            <span>Speed work or tempo</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Wednesday</strong>
                            <span>Easy run (4-6 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Thursday</strong>
                            <span>Tempo or easy run</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Friday</strong>
                            <span>Rest or easy run</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Saturday</strong>
                            <span>Medium run (6-10 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Sunday</strong>
                            <span>Long run (builds to 22 miles)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tab-content" id="advanced">
                <div class="highlight-box mb-xl">
                    <h3>Advanced Plan (16-20 weeks)</h3>
                    <p>High-mileage plan for experienced runners seeking PRs</p>
                </div>
                
                <div class="weekly-structure">
                    <h4 class="text-center mb-lg">Weekly Structure</h4>
                    <div class="content-grid">
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Monday</strong>
                            <span>Easy run (6-8 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Tuesday</strong>
                            <span>Speed work</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Wednesday</strong>
                            <span>Easy run (6-8 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Thursday</strong>
                            <span>Tempo or threshold</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Friday</strong>
                            <span>Easy run (4-6 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Saturday</strong>
                            <span>Medium long run (10-14 miles)</span>
                        </div>
                        <div class="info-card">
                            <strong style="color: var(--primary-blue);">Sunday</strong>
                            <span>Long run (builds to 22+ miles)</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Nutrition Section -->
        <section id="nutrition" class="content-section">
            <div class="section-header">
                <h2>Nutrition Strategy</h2>
                <p class="section-subtitle">Fuel your training and race day performance</p>
            </div>

            <div class="content-grid">
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-utensils"></i>
                    </div>
                    <h3>Daily Nutrition</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li><strong>Carbohydrates:</strong> 55-65% of calories</li>
                        <li><strong>Protein:</strong> 15-20% of calories</li>
                        <li><strong>Fats:</strong> 20-30% of calories</li>
                        <li><strong>Hydration:</strong> 8-10 glasses daily</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <h3>Pre-Run Fueling</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>Eat 2-3 hours before long runs</li>
                        <li>Focus on easily digestible carbs</li>
                        <li>Limit fiber and fat intake</li>
                        <li>Stay hydrated but don't overdrink</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-running"></i>
                    </div>
                    <h3>During Long Runs</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>30-60g carbs/hour after 60 minutes</li>
                        <li>Practice race-day nutrition</li>
                        <li>Use sports drinks, gels, or foods</li>
                        <li>Drink 4-6 oz every 15-20 minutes</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h3>Post-Run Recovery</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>Eat within 30-60 minutes</li>
                        <li>Include carbs and protein (3:1 ratio)</li>
                        <li>Rehydrate with 150% of fluid lost</li>
                        <li>Focus on anti-inflammatory foods</li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Essential Gear Section -->
        <section id="gear" class="content-section">
            <div class="section-header">
                <h2>Essential Gear</h2>
                <p class="section-subtitle">Equipment to support your training journey</p>
            </div>

            <div class="content-grid">
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-running"></i>
                    </div>
                    <h3>Running Shoes</h3>
                    <p style="margin: 1rem 0;"><strong>Most Important Investment:</strong> Visit a specialty store for gait analysis.</p>
                    <ul style="text-align: left;">
                        <li>Replace every 300-500 miles</li>
                        <li>Consider having 2 pairs to rotate</li>
                        <li>Break in new shoes gradually</li>
                        <li>Choose based on foot type</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-tshirt"></i>
                    </div>
                    <h3>Clothing</h3>
                    <p style="margin: 1rem 0;"><strong>Moisture-wicking fabrics</strong> prevent chafing and improve comfort.</p>
                    <ul style="text-align: left;">
                        <li>Avoid cotton - choose synthetic</li>
                        <li>Compression shorts for long runs</li>
                        <li>Weather-appropriate layers</li>
                        <li>Reflective gear for safety</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-stopwatch"></i>
                    </div>
                    <h3>Tracking & Safety</h3>
                    <p style="margin: 1rem 0;"><strong>Monitor progress</strong> and stay safe during training.</p>
                    <ul style="text-align: left;">
                        <li>GPS watch or smartphone app</li>
                        <li>Heart rate monitor (optional)</li>
                        <li>ID and emergency contacts</li>
                        <li>Headlamp for dark runs</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-first-aid-kit"></i>
                    </div>
                    <h3>Accessories</h3>
                    <p style="margin: 1rem 0;"><strong>Additional items</strong> for enhanced performance.</p>
                    <ul style="text-align: left;">
                        <li>Anti-chafing products</li>
                        <li>Hydration belt or bottle</li>
                        <li>Foam roller for recovery</li>
                        <li>Sunglasses and sunscreen</li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Injury Prevention Section -->
        <section id="injury-prevention" class="content-section">
            <div class="section-header">
                <h2>Injury Prevention</h2>
                <p class="section-subtitle">Stay healthy throughout your training</p>
            </div>

            <div class="content-grid mb-xl">
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h3>Progressive Overload</h3>
                    <p>Increase weekly mileage by no more than 10% each week. Sudden increases are the leading cause of injuries.</p>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-dumbbell"></i>
                    </div>
                    <h3>Strength Training</h3>
                    <p>Include 2-3 strength sessions weekly focusing on core, hips, and legs for injury prevention.</p>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-bed"></i>
                    </div>
                    <h3>Adequate Recovery</h3>
                    <p>Plan rest days and easy runs. Your body adapts during recovery, not during workouts.</p>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <h3>Listen to Your Body</h3>
                    <p>Distinguish between normal fatigue and potential injury. When in doubt, rest or consult a professional.</p>
                </div>
            </div>

            <div class="highlight-box">
                <h3>Common Running Injuries & Prevention</h3>
                <div class="content-grid" style="margin-top: 2rem;">
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Runner's Knee</h4>
                        <p><strong>Prevention:</strong> Strengthen quadriceps and hip muscles, avoid sudden mileage increases</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>IT Band Syndrome</h4>
                        <p><strong>Prevention:</strong> Hip strengthening, proper warm-up, avoid cambered surfaces</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Plantar Fasciitis</h4>
                        <p><strong>Prevention:</strong> Proper footwear, calf stretching, gradual increases</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Shin Splints</h4>
                        <p><strong>Prevention:</strong> Proper shoes, softer surfaces, strengthen lower legs</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Race Day Tips Section -->
        <section id="race-day" class="content-section">
            <div class="section-header">
                <h2>Race Day Strategy</h2>
                <p class="section-subtitle">Execute your training on the big day</p>
            </div>

            <div class="highlight-box mb-xl">
                <h3>Race Week Timeline</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin-top: 2rem;">
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                        <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.5rem; font-weight: bold;">7</div>
                        <h4>7 Days Before</h4>
                        <p>Final long run (6-8 miles easy), carb loading begins</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                        <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.5rem; font-weight: bold;">3</div>
                        <h4>3 Days Before</h4>
                        <p>Easy runs only, increase carbs to 70%</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                        <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.5rem; font-weight: bold;">1</div>
                        <h4>Day Before</h4>
                        <p>Rest or easy 20-30 minutes, prepare gear</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                        <div style="width: 50px; height: 50px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; font-size: 1.5rem; font-weight: bold;">0</div>
                        <h4>Race Day</h4>
                        <p>Wake 3-4 hours early, familiar breakfast</p>
                    </div>
                </div>
            </div>

            <div class="content-grid">
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-play"></i>
                    </div>
                    <h3>Conservative Start</h3>
                    <p>Run the first 10K 10-15 seconds per mile slower than goal pace. You'll feel easy and have energy for later.</p>
                </div>
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-equals"></i>
                    </div>
                    <h3>Steady Middle</h3>
                    <p>Miles 6-20: Settle into goal pace. Focus on form, fueling, and staying relaxed.</p>
                </div>
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-flag-checkered"></i>
                    </div>
                    <h3>Strong Finish</h3>
                    <p>Miles 20-26.2: If feeling good, gradually increase effort. Save something for the final kick!</p>
                </div>
            </div>
        </section>

        <!-- Recovery Section -->
        <section id="recovery" class="content-section">
            <div class="section-header">
                <h2>Recovery & Beyond</h2>
                <p class="section-subtitle">Recover properly and plan your next goals</p>
            </div>

            <div class="content-grid mb-xl">
                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <h3>Immediate (0-24 hours)</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>Walk 10-15 minutes after finishing</li>
                        <li>Rehydrate and eat within 30 minutes</li>
                        <li>Ice bath or cold shower</li>
                        <li>Elevate legs and rest</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-calendar-week"></i>
                    </div>
                    <h3>Short-term (1-7 days)</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>Complete rest for 2-3 days</li>
                        <li>Light walking and stretching</li>
                        <li>Massage or foam rolling</li>
                        <li>Focus on sleep and nutrition</li>
                    </ul>
                </div>

                <div class="info-card">
                    <div class="card-icon">
                        <i class="fas fa-calendar-alt"></i>
                    </div>
                    <h3>Long-term (1-4 weeks)</h3>
                    <ul style="text-align: left; margin-top: 1rem;">
                        <li>Gradual return to easy running</li>
                        <li>One easy day per mile raced</li>
                        <li>Cross-training and strength</li>
                        <li>Plan your next goals</li>
                    </ul>
                </div>
            </div>

            <div class="highlight-box">
                <h3>What's Next?</h3>
                <div class="content-grid" style="margin-top: 2rem;">
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Run Another Marathon</h4>
                        <p>Wait 6-8 weeks before starting another cycle. Consider different courses or time goals.</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Try Different Distances</h4>
                        <p>Explore 5Ks, 10Ks, or half marathons. Shorter distances help build speed.</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.1); padding: 1.5rem; border-radius: 0.75rem;">
                        <h4>Focus on Strength</h4>
                        <p>Build a stronger base with cross-training and address weaknesses.</p>
                    </div>
                </div>
            </div>
        </section>
    `;
    
    dynamicContent.innerHTML = sectionsHTML;
}

// Tab System for Training Plans
function setupTabSystem() {
    // Use event delegation since content is loaded dynamically
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('tab-button')) {
            const tabButtons = document.querySelectorAll('.tab-button');
            const tabContents = document.querySelectorAll('.tab-content');
            const targetTab = e.target.getAttribute('data-tab');
            
            // Remove active class from all tabs
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            e.target.classList.add('active');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        }
    });
}

// Smooth scrolling for anchor links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

// Add some interactive features
function addInteractiveFeatures() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.info-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize interactive features after content loads
setTimeout(addInteractiveFeatures, 100);