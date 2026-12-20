import { source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import { createRelativeLink } from 'fumadocs-ui/mdx';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const RelativeLink = createRelativeLink(source, page);
  const filePath = page.path.replace(/(^|\/)index\.mdx$/, '$1README.md').replace(/\.mdx$/, '.md');
  const githubPath = filePath.split('/').map(encodeURIComponent).join('/');
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const DocLink = ({ href, ...props }: ComponentProps<'a'>) => (
    href?.startsWith(basePath + '/xbook-assets/')
      ? <a href={href} {...props} />
      : <RelativeLink href={href} {...props} />
  );

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className="mb-6 flex items-center border-b pb-4">
        <ViewOptionsPopover
          githubUrl={'https://github.com/CJacobe92/xti4n/blob/main/' + githubPath}
        />
        <a className="ms-auto text-sm text-fd-muted-foreground hover:text-fd-foreground" href={'https://github.com/CJacobe92/xti4n/edit/main/' + githubPath}>Edit on GitHub</a>
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: DocLink,
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<'/[[...slug]]'>,
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}
