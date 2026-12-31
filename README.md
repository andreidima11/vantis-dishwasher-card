# Vantis Dishwasher Card

An animated Home Assistant dishwasher card. Version 0.1.0 uses a self-contained JavaScript module and inline SVG. The controls and editor follow [Vantis Vacuum Card](https://github.com/andreidima11/vantis-vacuum-card). [Instalare în română](INSTALARE.md)

![Illustration of the four washing stages](dishwasher.gif)

The cutaway reveals two racks, glasses, mugs, plates and cutlery. Spray, bubbles, rinsing, steam and clean dishes follow the stage sensor. The selected wash zone limits the spray to the relevant rack when recognized. The door is illustrative. The animation does not report a physical door state.

## HACS

In HACS open **Custom repositories**, add `https://github.com/andreidima11/vantis-dishwasher-card` as **Dashboard**, then download Vantis Dishwasher Card and refresh your dashboard.

## Manual installation

1. Copy the root file `vantis-dishwasher-card.js` into `/config/www/`. Restart Home Assistant if you just created the directory.
2. Open **Settings → Dashboards → ⋮ → Resources** and add `/local/vantis-dishwasher-card.js?v=0.1.0` as a JavaScript module.
3. Refresh the dashboard and add **Vantis Dishwasher Card**. Choose the **Progress** sensor that reports stages such as washing, rinsing or drying. The percentage is a separate sensor.
4. In **Entities** or **Diagnostics** inspect the matches. **Fill from device** copies unique matches into blank fields on both tabs. Manual IDs take priority. Selecting a different main entity in the editor clears the previous device assignments. Use **Read only** while checking the setup.

The card looks for unique matches by ID suffix, translation key or original name on the same Home Assistant device. If a registry entry is missing, renamed or ambiguous, set the entity explicitly. The card does not require the SmartThings API or an external server of its own. It uses existing Home Assistant entities.

## Configuration

Minimal example with a fictional ID. Replace all example IDs with your own.

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.kitchen_dishwasher_progress
```

Full example with optional settings and entity overrides

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.kitchen_dishwasher_progress
name: Kitchen
show_title: true
size: medium
theme: vantis
language: auto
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

Start, resume, stop and power request confirmation. Pause is immediate. A pending command waits up to 12 seconds for an updated state. Resume uses the configured Start button. The integration must support this. When configured, Smart Control must be connected and child lock must be off to send commands. Controls also depend on device state and Home Assistant permissions.

The program menu uses actual select options. Change wash settings while idle. The diagnostics tab displays reported counters and filter data. Water and energy are displayed as reported, without calculating per-cycle consumption. The time fields accept ISO timestamps and numeric durations in minutes, seconds or hours. An end timestamp takes precedence while running. The progress bar is hidden for missing or invalid values.

### Multiple dishwashers

Select **+ Add** in the editor. Swipe on the card or choose a name below it. Each extra profile inherits the top-level theme, language, title visibility and size unless overridden. Check read-only mode on each profile.

```yaml
type: custom:vantis-dishwasher-card
entity: sensor.downstairs_progress
name: Downstairs
dishwashers:
  - entity: sensor.upstairs_progress
    name: Upstairs
    language: ro
```

Based on the MIT-licensed Vantis Vacuum Card v1.0.1 by andreidima11. See [LICENSE](LICENSE).
