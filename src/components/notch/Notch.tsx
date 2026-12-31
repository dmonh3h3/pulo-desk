import { useState, useEffect, useRef } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { motion, AnimatePresence } from 'motion/react';
import { Music2, ChevronDown, Activity, X } from 'lucide-react';
import { currentMonitor, getCurrentWindow, PhysicalPosition } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

type NotchState = 'idle' | 'expanded';

const TOP_OFFSET = 10;

export default function Notch() {
  const [state, setState] = useState<NotchState>('idle');
  const [loading, setLoading] = useState(false);

  const expanded = state === 'expanded';
  const busy = useRef(false);

  async function positionNotch() {
    const monitor = await currentMonitor();

    if (!monitor) return;

    // Read actual native window dimensions.
    const windowSize = await appWindow.outerSize();

    const x = monitor.position.x + (monitor.size.width - windowSize.width) / 2;

    await appWindow.setPosition(
      new PhysicalPosition(Math.round(x), monitor.position.y + TOP_OFFSET)
    );
  }

  async function toggleNotch() {
    if (busy.current) return;

    busy.current = true;
    setLoading(true);

    const next = !expanded;

    try {
      await invoke('set_notch_expanded', {
        expanded: next,
      });

      await positionNotch();

      setState(next ? 'expanded' : 'idle');
    } catch (error) {
      console.error('Notch error:', error);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  useEffect(() => {
    positionNotch().catch(console.error);
  }, []);

  return (
    <div className="flex h-full w-full box-border items-start justify-center bg-transparent">
      <motion.div
        className="box-border h-full w-full overflow-hidden rounded-full border border-white/10 bg-[rgb(5_5_5_/_96%)] px-3 pb-3 text-white shadow-[0_8px_24px_rgb(0_0_0_/_35%),inset_0_1px_0_rgb(255_255_255_/_5%)] transition-[border-radius,box-shadow] duration-300 data-[state=expanded]:rounded-[28px] data-[state=expanded]:shadow-[0_16px_40px_rgb(0_0_0_/_45%),inset_0_1px_0_rgb(255_255_255_/_5%)]"
        layout
        data-state={state}
        transition={{
          layout: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          },
        }}
      >
        <button
          type="button"
          className="relative flex h-[43px] w-full cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-white"
          onClick={toggleNotch}
          disabled={loading}
          aria-expanded={expanded}
        >
          <div className="absolute left-3.5 grid size-[13px] place-items-center rounded-full bg-[#171717]">
            <div className="size-1.5 rounded-full bg-[#263e59]" />
          </div>

          <AnimatePresence mode="wait">
            {expanded ? (
              <motion.div
                key="expanded-header"
                className="flex items-center gap-2 text-xs font-semibold"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
              >
                <Music2 size={16} />
                <span>Now Playing</span>
                <ChevronDown size={16} />
              </motion.div>
            ) : (
              <motion.div
                key="idle-header"
                className="flex items-center gap-2 text-xs font-semibold"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
              >
                <span className="size-[7px] rounded-full bg-green-500" />
                <span>Notch</span>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        {/* EXPANDED CONTENT */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className="flex origin-top flex-col gap-2.5 pt-3"
              initial={{
                opacity: 0,
                y: -12,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -8,
                scale: 0.96,
              }}
              transition={{
                duration: 0.25,
                ease: 'easeOut',
              }}
            >
              <div className="flex min-h-[70px] items-center gap-3 rounded-2xl border border-[#292929] bg-[#151515] p-3">
                <div className="grid size-10 place-items-center rounded-xl bg-[#252525]">
                  <Music2 size={22} />
                </div>

                <div className="flex-1">
                  <strong className="text-[13px]">Music Player</strong>
                  <p className="mt-[5px] text-[11px] text-[#858585]">Nothing playing right now</p>
                </div>

                <div className="size-[7px] rounded-full bg-green-500" />
              </div>

              <div className="flex min-h-[70px] items-center gap-3 rounded-2xl border border-[#292929] bg-[#151515] p-3">
                <div className="grid size-10 place-items-center rounded-xl bg-[#252525]">
                  <Activity size={22} />
                </div>

                <div className="flex-1">
                  <strong className="text-[13px]">System Monitor</strong>
                  <p>CPU · RAM · GPU</p>
                </div>
              </div>

              <div className="flex items-center justify-between px-1 pt-2 text-[11px] text-[#777]">
                <span>Windows Notch</span>

                <button type="button" onClick={toggleNotch} aria-label="Collapse notch" className="cursor-pointer border-0 bg-transparent text-[#999]">
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
