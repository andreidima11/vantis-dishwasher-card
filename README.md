# Vantis Dishwasher Card

Install Vantis Dishwasher Card from the **Home Assistant Marketplace** to track your dishwasher on your dashboard. The compact view shows the current stage, remaining time and percentage next to an animated dishwasher. Tap it to open the full controls without starting or stopping a cycle.

Developed on a **Samsung dishwasher using LocalThings**, the card also works with other brands that expose comparable Home Assistant entities and states. Compatibility depends on your integration. A cycle stage sensor drives the animation. Percentage, time, controls and diagnostic readings are optional. For manual mapping, see [Configuration](#configuration).

![Vantis, Classic and Noctis in full and compact views](themes.png)

**[Romanian installation guide](INSTALARE.md)** · **[Download the JavaScript module](vantis-dishwasher-card.js)** · **v0.5.3**

## Gallery

These illustrations use the card’s SVG model and sample data. The actual layout follows your dashboard width, theme colors and available entities.

### Cycle states

![Fourteen dishwasher states including pre-wash, washing, rinsing, drying, door open, paused, delayed start and alarms](stages.png)

### Controls and diagnostics

A slim indicator on the right shows how far you have scrolled. Tap the down arrow to advance one page. At the end it points up and returns you to the top. Both disappear when everything fits. The floor and lighting fade gently below the dishwasher.

![Controls with the delay slider and a customized Diagnostics panel](settings.png)

### Full view sizes

![Small, medium and large appliance size comparison](sizes.png)

## Install from the Home Assistant Marketplace

1. In Home Assistant 2026.11 or later, open **Settings → Marketplace** as an administrator and search for **Vantis Dishwasher Card**.
2. Open the card, select **Install**, confirm the installation and refresh your dashboard.
3. Add **Vantis Dishwasher Card** to your dashboard. Select the **Progress** sensor that reports stages such as `washing`. Assign the numeric percentage sensor under **Entities → Progress**.
4. Check the detected entities, including the program and remaining time. Enable **Read only** if you only want to monitor the appliance.

For updates, open **Settings → Updates**. Your existing YAML still works. On Home Assistant versions before 2026.11, search for the card in HACS instead.

## A compact card for your home screen

![Compact view with progress and time remaining](compact.gif)

In **Appearance**, turn on **Compact view**. Then enable **Show only during a cycle** if you want the card to disappear between runs. Both options are off by default, so existing dashboards keep their layout.

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.kitchen_dishwasher_progress
language: en
compact: true
active_only: true
```

Replace the example ID with your stage sensor. If you already have a working card, copy it to your home screen and add just the last two lines.

- Tap anywhere on the compact card to expand it. Use the up arrow or Escape to collapse it. The selected size controls the full view.
- Active-only visibility keeps pauses, delayed starts, an open door and alarms visible. The card hides when idle, off, finished or unavailable. The editor preview stays visible for configuration. With several profiles, an active dishwasher can bring the card back.
- Missing time or percentage readings are omitted. The progress bar uses the reported percentage. Its moving highlight does not estimate progress.

## Animated wash stages

![Illustration of the wash, rinse, dry and finished stages](dishwasher.gif)

Two waves move across the bottom of the tub while the dishwasher washes or rinses. Jets follow the selected wash zone when recognized. During washing, bubbles rise from a moving layer of foam. Rinsing clears the foam and leaves faster water jets. Steam rises during drying and the clean dishes sparkle when finished. To see the finished state, leave active-only visibility off. The door is illustrative and does not report a physical door position.

Both previews use sample readings. The card runs as a single JavaScript module with inline SVG. No external images or additional dashboard plugins are required.

## Door status and Samsung notifications

<img src="door.png" width="260" alt="The open door reveals the lower rack and detergent compartment">

The Samsung code `DoorA_Opened` displays **Door open** in both layouts. The door folds down, the spray stops and Start stays disabled. A pending start confirmation is dismissed. When the signal clears, the card follows the reported cycle without sending a command.

Some Samsung dishwashers briefly report `DishA_Enable` during a normal cycle. When this code appears on its own, both layouts keep showing the current stage, such as **Prewash**. You can still see the code under **Settings → Diagnostics**. Other alarms and faults reported by the machine or stage sensor remain visible.

## Manual installation

1. Copy the root file `vantis-dishwasher-card.js` into `/config/www/`. Restart Home Assistant if you just created the directory.
2. Open **Settings → Dashboards → ⋮ → Resources** and add `/local/vantis-dishwasher-card.js?v=0.5.3` as a JavaScript module.
3. Refresh the dashboard and add **Vantis Dishwasher Card**. Choose the **Progress** sensor that reports stages such as washing, rinsing or drying. The percentage is a separate sensor.
4. In **Entities** or **Diagnostics** inspect the matches. **Fill from device** copies unique matches into blank fields on both tabs. Manual IDs take priority. Selecting a different main entity in the editor clears the previous device assignments. Use **Read only** while checking the setup.

The card looks for unique matches by ID suffix, translation key or original name on the same Home Assistant device. If a registry entry is missing, renamed or ambiguous, set the entity explicitly. The card does not require the SmartThings API or an external server of its own. It uses existing Home Assistant entities.

## Configuration

English example with a fictional ID. Replace all example IDs with your own.

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.kitchen_dishwasher_progress
language: en
```

Full example with optional settings and entity overrides

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.kitchen_dishwasher_progress
name: Kitchen
show_title: true
size: medium
theme: vantis
language: en
auto_detect: true
animations: true
read_only: false
machine_state_entity: sensor.kitchen_dishwasher_machine_state
running_entity: binary_sensor.kitchen_dishwasher_running
progress_entity: sensor.kitchen_dishwasher_progress_percent
completion_time_entity: sensor.kitchen_dishwasher_completion_time
estimated_finish_entity: sensor.kitchen_dishwasher_estimated_finish
cycle_entity: select.kitchen_dishwasher_cycle
smart_control_entity: binary_sensor.kitchen_dishwasher_smart_control
child_lock_entity: binary_sensor.kitchen_dishwasher_child_lock
alarm_code_entity: sensor.kitchen_dishwasher_alarm_code
power_entity: switch.kitchen_dishwasher_power
start_entity: button.kitchen_dishwasher_start
pause_entity: button.kitchen_dishwasher_pause
stop_entity: button.kitchen_dishwasher_stop
auto_release_dry_entity: switch.kitchen_dishwasher_auto_release_dry
sanitize_entity: switch.kitchen_dishwasher_sanitize
speed_booster_entity: switch.kitchen_dishwasher_speed_booster
storm_wash_entity: switch.kitchen_dishwasher_storm_wash
wash_zone_entity: select.kitchen_dishwasher_wash_zone
delay_start_entity: number.kitchen_dishwasher_delay_start
sound_entity: switch.kitchen_dishwasher_sound
water_consumption_entity: sensor.kitchen_dishwasher_water_consumption
energy_entity: sensor.kitchen_dishwasher_energy
energy_saved_entity: sensor.kitchen_dishwasher_energy_saved
drum_clean_due_in_entity: sensor.kitchen_dishwasher_drum_clean_due_in
filter_status_entity: sensor.kitchen_dishwasher_filter_status
filter_usage_entity: sensor.kitchen_dishwasher_filter_usage
diagnosis_status_entity: sensor.kitchen_dishwasher_diagnosis_status
cycle_label: Program
completion_time_label: Time left
estimated_finish_label: Ends at
progress_label: Progress
```

### Editor and appearance

Use **Appearance**, **Entities**, **Diagnostics** and **Labels**. Clear a custom label to restore its default. For YAML replace the corresponding `_entity` suffix with `_label`. The stage prefix uses `stage_label`. Integration-specific option values can keep their native names.

- Languages are `auto`, `ro` and `en`. Auto follows Home Assistant and falls back to English.
- Sizes are `small`, `medium` and `large`. Keep the dashboard height automatic for the compact idle view.
- Themes are `vantis`, `classic` and `noctis`. Classic follows the active Home Assistant theme. Noctis uses dark fallback colors.
- The animation respects reduced motion. Settings open within the card. The editor and settings show the loaded version.

### Controls and readings

Start, resume, stop and power request confirmation. With multiple dishwashers, the prompt identifies the selected appliance by name or number. Technical entity IDs are hidden in prompts and error messages. Pause is immediate. A pending command waits up to 12 seconds for an updated state. Resume uses the configured Start button. The integration must support this. Start and resume require a closed door, a suitable machine state and confirmation from any assigned Smart Control and child lock sensors. An active child lock, editor preview or read-only mode prevents all commands.

The card checks each switch, selector and number independently. Smart Control no longer disables the whole panel. During a cycle, Pause and Stop depend on their respective buttons. Home Assistant and the appliance may still reject an action, including changing the program during a wash.

Open **Settings → Diagnostics → Control status** to check the entity and reason for each disabled main button. **Settings → Controls** shows why individual options are unavailable.

The program menu uses actual select options. For best results, select the program before starting. The diagnostics tab displays reported counters and filter data. Water and energy are displayed as reported, without calculating per-cycle consumption. The time fields accept ISO timestamps and numeric durations in minutes, seconds or hours. An end timestamp takes precedence while running. The progress bar is hidden for missing or invalid values.

### Multiple dishwashers

Select **+ Add** in the editor. Swipe on the expanded card or choose a name below it. Each extra profile inherits the top-level theme, language, title visibility, compact view and size unless overridden. Check read-only mode on each profile.

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.downstairs_progress
language: en
name: Downstairs
dishwashers:
  - entity: sensor.upstairs_progress
    name: Upstairs
    language: en
```

## Customize Diagnostics

Open **Edit card → Diagnostics → Visible in Diagnostics**. Each dishwasher has its own settings. Turn off individual control status rows and readings, or use **Hide all** and enable just the readings you want. If no visible rows remain, the card hides the Diagnostics tab. **Show all** restores the rows.

**Technical details** is off by default. Enable it to show entity IDs and raw sensor information on separate lines. Hiding a row leaves the entity assigned. Controls, alarms and safety checks continue to use it.

For example, to hide the four control status rows and the filter readings, add these optional settings to your existing card or dishwasher profile.

```yaml
hidden_diagnostics: [power, start, pause, stop, filter_status, filter_usage]
diagnostic_details: false
```

Other supported row keys are `smart_control`, `child_lock`, `alarm_code`, `water_consumption`, `energy`, `energy_saved`, `drum_clean_due_in` and `diagnosis_status`.

## Changes in v0.3.0

- Fixed controls that appeared locked on LocalThings dishwashers. When the child lock sensor has the Home Assistant [lock device class](https://www.home-assistant.io/integrations/binary_sensor/#device-class), `on` means unlocked and `off` means locked. Plain child lock flags keep their existing behavior. Diagnostics now include the device class and raw state.
- Drag **Settings → Controls → Delay start** to choose a delay. The slider follows the number entity’s limits, step and unit. The value updates while dragging and sends once on release.
- Use Home Assistant’s program labels for model-specific codes. The selected rack also controls which jets run.
- Added moving foam and rising soap bubbles to the wash stage in both layouts. The rinse stage uses clear water.

Existing configurations work without YAML changes. Refresh the dashboard after updating. Check the version next to **Settings**.

## Changes in v0.2.1

- Separate door-open notifications from faults and show the open door on the appliance.
- Evaluate each control separately and report why a command is unavailable.
- Keep Start and Resume disabled when the door is open.

## Changes in v0.2.0

- Added the compact layout, tap to expand and optional cycle-based visibility.
- Animated the water line and reflections in both views. The animation respects reduced motion.
- Added English and Romanian editor controls. Existing configurations retain the full view.

Based on the MIT-licensed Vantis Vacuum Card v1.0.1 by andreidima11. See [LICENSE](LICENSE).
