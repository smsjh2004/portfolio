import { useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import Monitor from './Monitor';

/** 왼쪽 장비와 오른쪽 화면이 연결된 모습입니다. */
export default function GatewayStage() {
  const host = useRef<HTMLDivElement>(null);
  const link = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import('../three/gateway')
      .then(({ mountGateway }) => {
        if (!cancelled && host.current) dispose = mountGateway(host.current, 'gateway', link.current);
      })
      .catch(() => setFailed(true));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  // 장비에 마우스를 올리면 화면과 연결선이 밝아집니다.
  const sync = () => setActive(host.current?.dataset.hover === 'true');

  return (
    <>
      <div className="title">
        <h1><em>개발자</em> {profile.name}</h1>
        <p>IoT · 프론트엔드 · 임베디드 엔지니어, 장비와 화면을 연결합니다</p>
      </div>

      <div className="flow">
        <div className="source">
          <div className="stage">
            <div
              className="device"
              ref={host}
              onPointerMove={sync}
              onPointerDown={sync}
              onPointerLeave={() => setActive(false)}
              role="img"
              aria-label="안테나 4개와 상태 화면, 통신 단자가 있는 IoT 게이트웨이 3D 모형"
            />
          </div>
          <p className="hint">{failed ? '이 브라우저에서는 3D 기기를 표시할 수 없어요.' : '장비에 마우스를 올려 보세요'}</p>
        </div>

        <div ref={link} className={active ? 'link on' : 'link'} aria-hidden="true"><i /></div>

        <Monitor active={active} />
      </div>

    </>
  );
}
