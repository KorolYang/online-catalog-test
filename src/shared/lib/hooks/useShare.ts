export const useShare = () => {
    const share = async ({
      title,
      text,
      url,
    }: {
      title: string;
      text?: string;
      url?: string;
    }) => {
      if (navigator.share) {
        try {
          await navigator.share({
            title,
            text,
            url: url ?? window.location.href,
          });
        } catch {
          // пользователь отменил
        }
      } else {
        await navigator.clipboard.writeText(url ?? window.location.href);
        alert("Ссылка скопирована");
      }
    };
  
    return { share };
  };
  